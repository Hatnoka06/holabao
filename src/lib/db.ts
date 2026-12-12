import Dexie, { type EntityTable } from 'dexie'
import type { Card } from 'ts-fsrs'
import { dayKey } from './progress'
import { newCard, rate, type Answer } from './srs'

export type Direction = 'recognize' | 'recall'
export type ReviewState = { id: string; wordId: string; direction: Direction; card: Card; due: number; updated_at: number }
export type Attempt = { id?: number; wordId: string; correct: boolean; kind: string; review: boolean; at: number; key?: string }
export type DailyLog = { date: string; seconds: number; xp: number; newEs: number; newZh: number; checkedIn: boolean; updated_at: number }
export type Mistake = { wordId: string; count: number; dueAt: number; updated_at: number }

// Lưu trên máy trước; đồng bộ Supabase (lib/sync.ts) so updated_at
export type Favorite = { wordId: string; updated_at: number }

/** Dấu đã xóa, để máy khác cũng xóa theo */
export type Deletion = { key: string; table: 'favorites' | 'mistakes'; wordId: string; updated_at: number }

export const db = new Dexie('holabao') as Dexie & {
  favorites: EntityTable<Favorite, 'wordId'>
  reviewStates: EntityTable<ReviewState, 'id'>
  attempts: EntityTable<Attempt, 'id'>
  dailyLog: EntityTable<DailyLog, 'date'>
  mistakes: EntityTable<Mistake, 'wordId'>
  deletions: EntityTable<Deletion, 'key'>
}
db.version(1).stores({
  reviewStates: 'id, wordId, due',
  attempts: '++id, wordId, at',
  dailyLog: 'date',
  mistakes: 'wordId, dueAt',
})

db.version(2).stores({ favorites: 'wordId' })
// Tìm nhanh bài kiểm tra đã đạt
db.version(3).stores({ attempts: '++id, wordId, at, kind' })

db.version(4).stores({ deletions: 'key' })

const DAY = 86_400_000

async function updateDay(change: (log: DailyLog) => void, goalMinutes: number, now: Date) {
  await db.transaction('rw', db.dailyLog, async () => {
    const date = dayKey(now)
    const log = (await db.dailyLog.get(date)) ?? { date, seconds: 0, xp: 0, newEs: 0, newZh: 0, checkedIn: false, updated_at: 0 }
    change(log)
    // Check-in tự động khi đạt mục tiêu (SPEC 10.4)
    log.checkedIn ||= log.seconds >= goalMinutes * 60
    log.updated_at = now.getTime()
    await db.dailyLog.put(log)
  })
}

export const addStudyTime = (seconds: number, goalMinutes: number, now = new Date()) =>
  updateDay((log) => void (log.seconds = Math.round(log.seconds + seconds)), goalMinutes, now)

export async function recordAttempt(wordId: string, kind: string, correct: boolean, goalMinutes: number, review = false, now = new Date()) {
  await db.attempts.add({ wordId, kind, correct, review, at: now.getTime() })
  await updateDay((log) => void (log.xp += correct ? 10 : 2), goalMinutes, now)
  if (correct) return
  // Câu sai vào Sổ lỗi sai, quay lại sau 1 đến 3 ngày
  const count = ((await db.mistakes.get(wordId))?.count ?? 0) + 1
  await db.mistakes.put({ wordId, count, dueAt: now.getTime() + Math.max(1, 4 - count) * DAY, updated_at: now.getTime() })
}

/** Bài luyện ngữ pháp, đọc, viết, nghe: tính XP, không đụng Sổ lỗi sai của từ vựng */
export async function recordPractice(kind: string, itemId: string, correct: boolean, goalMinutes: number, now = new Date()) {
  await db.attempts.add({ wordId: itemId, kind, correct, review: false, at: now.getTime() })
  await updateDay((log) => void (log.xp += correct ? 10 : 2), goalMinutes, now)
}

/** Đánh dấu xong một kỹ năng của Unit trong ngày (để Hôm nay và Lộ trình tự đánh dấu) */
export async function finishSkill(unitId: string, skill: string, now = new Date()) {
  const kind = `done:${skill}`
  await db.transaction('rw', db.attempts, async () => {
    const same = await db.attempts.where('wordId').equals(unitId).filter((a) => a.kind === kind && dayKey(new Date(a.at)) === dayKey(now)).count()
    if (!same) await db.attempts.add({ wordId: unitId, kind, correct: true, review: false, at: now.getTime() })
  })
}

export async function removeWord(table: 'favorites' | 'mistakes', wordId: string, now = new Date()) {
  await db.transaction('rw', db[table], db.deletions, async () => {
    await db[table].delete(wordId)
    await db.deletions.put({ key: `${table}:${wordId}`, table, wordId, updated_at: now.getTime() })
  })
}

/** Trả về true nếu vừa thêm vào Yêu thích */
export async function toggleFavorite(wordId: string, now = new Date()) {
  return db.transaction('rw', db.favorites, db.deletions, async () => {
    if (await db.favorites.get(wordId)) {
      await removeWord('favorites', wordId, now)
      return false
    }
    await db.favorites.put({ wordId, updated_at: now.getTime() })
    return true
  })
}

export async function learnWord(wordId: string, lang: 'es' | 'zh', goalMinutes: number, now = new Date()) {
  const added = await db.transaction('rw', db.reviewStates, async () => {
    if (await db.reviewStates.get(`${wordId}:recognize`)) return false
    const card = newCard(now)
    await db.reviewStates.bulkAdd(
      (['recognize', 'recall'] as const).map((direction) => ({
        id: `${wordId}:${direction}`, wordId, direction, card, due: now.getTime() + DAY, updated_at: now.getTime(),
      })),
    )
    return true
  })
  if (added) await updateDay((log) => void (lang === 'es' ? log.newEs++ : log.newZh++), goalMinutes, now)
}

export async function reviewCard(state: ReviewState, answer: Answer, goalMinutes: number, now = new Date()) {
  const card = rate(state.card, answer, now)
  await db.reviewStates.put({ ...state, card, due: card.due.getTime(), updated_at: now.getTime() })
  await recordAttempt(state.wordId, state.direction, answer !== 'again', goalMinutes, true, now)
  if (answer !== 'again') await removeWord('mistakes', state.wordId, now)
}

export async function exportData() {
  const [reviewStates, attempts, dailyLog, mistakes, favorites] = await Promise.all([
    db.reviewStates.toArray(), db.attempts.toArray(), db.dailyLog.toArray(), db.mistakes.toArray(), db.favorites.toArray(),
  ])
  return { exportedAt: new Date().toISOString(), reviewStates, attempts, dailyLog, mistakes, favorites }
}
