import Dexie, { type EntityTable } from 'dexie'
import type { Card } from 'ts-fsrs'
import { dayKey } from './progress'
import { newCard, rate, type Answer } from './srs'

export type Direction = 'recognize' | 'recall'
export type ReviewState = { id: string; wordId: string; direction: Direction; card: Card; due: number; updated_at: number }
export type Attempt = { id?: number; wordId: string; correct: boolean; kind: string; review: boolean; at: number }
export type DailyLog = { date: string; seconds: number; xp: number; newEs: number; newZh: number; checkedIn: boolean; updated_at: number }
export type Mistake = { wordId: string; count: number; dueAt: number; updated_at: number }

// Lưu trên máy trước; phần đồng bộ Supabase (Giai đoạn 2) sẽ đọc updated_at
export const db = new Dexie('holabao') as Dexie & {
  reviewStates: EntityTable<ReviewState, 'id'>
  attempts: EntityTable<Attempt, 'id'>
  dailyLog: EntityTable<DailyLog, 'date'>
  mistakes: EntityTable<Mistake, 'wordId'>
}
db.version(1).stores({
  reviewStates: 'id, wordId, due',
  attempts: '++id, wordId, at',
  dailyLog: 'date',
  mistakes: 'wordId, dueAt',
})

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
  updateDay((log) => void (log.seconds += seconds), goalMinutes, now)

export async function recordAttempt(wordId: string, kind: string, correct: boolean, goalMinutes: number, review = false, now = new Date()) {
  await db.attempts.add({ wordId, kind, correct, review, at: now.getTime() })
  await updateDay((log) => void (log.xp += correct ? 10 : 2), goalMinutes, now)
  if (correct) return
  // Câu sai vào Sổ lỗi sai, quay lại sau 1 đến 3 ngày
  const count = ((await db.mistakes.get(wordId))?.count ?? 0) + 1
  await db.mistakes.put({ wordId, count, dueAt: now.getTime() + Math.max(1, 4 - count) * DAY, updated_at: now.getTime() })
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
  if (answer !== 'again') await db.mistakes.delete(state.wordId)
}

export async function exportData() {
  const [reviewStates, attempts, dailyLog, mistakes] = await Promise.all([
    db.reviewStates.toArray(), db.attempts.toArray(), db.dailyLog.toArray(), db.mistakes.toArray(),
  ])
  return { exportedAt: new Date().toISOString(), reviewStates, attempts, dailyLog, mistakes }
}
