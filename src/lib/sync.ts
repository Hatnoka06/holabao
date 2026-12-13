/** Đồng bộ Dexie ↔ Supabase (SPEC 5.6): ghi máy trước, bản updated_at mới hơn thắng. */
import { db, type DailyLog, type ReviewState } from './db'
import { mergeDays, mergeRows } from './merge'

export type Row = Record<string, unknown>
export type Remote = {
  all: (table: string) => Promise<Row[]>
  upsert: (table: string, rows: Row[], conflict: string) => Promise<void>
}

const push = (remote: Remote, table: string, rows: Row[], conflict: string) =>
  rows.length ? remote.upsert(table, rows, conflict) : Promise.resolve()

// ponytail: tải và so toàn bộ bảng mỗi lần; khi dữ liệu lớn thì lọc theo updated_at từ lần đồng bộ trước
export async function syncAll(remote: Remote, userId: string) {
  // Mỗi bảng đồng bộ riêng: một bảng lỗi không được chặn các bảng còn lại (từng mất cả tiến độ vì một cột số lẻ)
  const steps: [string, () => Promise<void>][] = [
    ['review_states', () => syncReviews(remote, userId)],
    ['daily_log', () => syncDays(remote, userId)],
    ['favorites', () => syncDeletable(remote, userId, 'favorites')],
    ['mistakes', () => syncDeletable(remote, userId, 'mistakes')],
    ['attempts', () => syncAttempts(remote, userId)],
  ]
  const failed: string[] = []
  let first: unknown
  for (const [name, step] of steps) {
    try {
      await step()
    } catch (error) {
      failed.push(name)
      first ??= error
    }
  }
  if (failed.length) throw new SyncError(failed, first)
}

export class SyncError extends Error {
  constructor(readonly tables: string[], readonly cause: unknown) {
    const detail = cause && typeof cause === 'object' && 'message' in cause ? String(cause.message) : String(cause)
    super(`${tables.join(', ')}: ${detail}`)
  }
}

async function syncReviews(remote: Remote, user_id: string) {
  const theirs: ReviewState[] = (await remote.all('review_states')).map((r) => {
    const card = r.card as ReviewState['card']
    return {
      id: String(r.id), wordId: String(r.word_id), direction: r.direction as ReviewState['direction'],
      card: { ...card, due: new Date(card.due), last_review: card.last_review ? new Date(card.last_review) : undefined },
      due: Number(r.due), updated_at: Number(r.updated_at),
    }
  })
  const { toLocal, toRemote } = mergeRows(await db.reviewStates.toArray(), theirs, (r) => r.id)
  await db.reviewStates.bulkPut(toLocal)
  await push(remote, 'review_states', toRemote.map((r) => ({
    user_id, id: r.id, word_id: r.wordId, direction: r.direction, card: r.card, due: Math.round(r.due), updated_at: Math.round(r.updated_at),
  })), 'user_id,id')
}

async function syncDays(remote: Remote, user_id: string) {
  const theirs: DailyLog[] = (await remote.all('daily_log')).map((r) => ({
    date: String(r.date), seconds: Number(r.seconds), xp: Number(r.xp), newEs: Number(r.new_es), newZh: Number(r.new_zh),
    checkedIn: Boolean(r.checked_in), updated_at: Number(r.updated_at),
  }))
  const { toLocal, toRemote } = mergeDays(await db.dailyLog.toArray(), theirs)
  await db.dailyLog.bulkPut(toLocal)
  await push(remote, 'daily_log', toRemote.map((r) => ({
    // Cột trên máy chủ là số nguyên: số lẻ (99.71 giây) làm cả lần đồng bộ bị từ chối
    user_id, date: r.date, seconds: Math.round(r.seconds), xp: Math.round(r.xp), new_es: Math.round(r.newEs), new_zh: Math.round(r.newZh),
    checked_in: r.checkedIn, updated_at: Math.round(r.updated_at),
  })), 'user_id,date')
}

type Item = { wordId: string; updated_at: number; deleted: boolean; count?: number; dueAt?: number }

async function syncDeletable(remote: Remote, user_id: string, table: 'favorites' | 'mistakes') {
  const theirs: Item[] = (await remote.all(table)).map((r) => ({
    wordId: String(r.word_id), updated_at: Number(r.updated_at), deleted: Boolean(r.deleted),
    ...(table === 'mistakes' ? { count: Number(r.count), dueAt: Number(r.due_at) } : {}),
  }))
  const mine = new Map<string, Item>()
  for (const d of await db.deletions.toArray()) {
    if (d.table === table) mine.set(d.wordId, { wordId: d.wordId, updated_at: d.updated_at, deleted: true, count: 0, dueAt: 0 })
  }
  for (const row of await db[table].toArray()) {
    if (row.updated_at >= (mine.get(row.wordId)?.updated_at ?? 0)) mine.set(row.wordId, { ...row, deleted: false })
  }
  const { toLocal, toRemote } = mergeRows([...mine.values()], theirs, (r) => r.wordId)
  for (const { deleted, ...item } of toLocal) {
    const key = `${table}:${item.wordId}`
    if (deleted) {
      await db[table].delete(item.wordId)
      await db.deletions.put({ key, table, wordId: item.wordId, updated_at: item.updated_at })
    } else {
      await db.deletions.delete(key)
      if (table === 'mistakes') await db.mistakes.put({ wordId: item.wordId, count: item.count!, dueAt: item.dueAt!, updated_at: item.updated_at })
      else await db.favorites.put({ wordId: item.wordId, updated_at: item.updated_at })
    }
  }
  await push(remote, table, toRemote.map((r) => ({
    user_id, word_id: r.wordId, updated_at: Math.round(r.updated_at), deleted: r.deleted,
    ...(table === 'mistakes' ? { count: Math.round(r.count ?? 0), due_at: Math.round(r.dueAt ?? 0) } : {}),
  })), 'user_id,word_id')
}

/** Lịch sử làm bài chỉ thêm, không sửa: mỗi dòng một khóa riêng */
async function syncAttempts(remote: Remote, user_id: string) {
  await db.attempts.toCollection().modify((a) => void (a.key ||= crypto.randomUUID()))
  const mine = await db.attempts.toArray()
  const theirs = await remote.all('attempts')
  const have = new Set(mine.map((a) => a.key))
  const sent = new Set(theirs.map((r) => r.client_key))
  await db.attempts.bulkAdd(theirs.filter((r) => !have.has(String(r.client_key))).map((r) => ({
    key: String(r.client_key), wordId: String(r.word_id), kind: String(r.kind), correct: Boolean(r.correct),
    review: Boolean(r.review), at: Number(r.at),
  })))
  await push(remote, 'attempts', mine.filter((a) => !sent.has(a.key)).map((a) => ({
    user_id, client_key: a.key, word_id: a.wordId, kind: a.kind, correct: a.correct, review: a.review, at: Math.round(a.at),
  })), 'user_id,client_key')
}
