// @vitest-environment node
import 'fake-indexeddb/auto'
import { beforeEach, expect, test } from 'vitest'
import { addStudyTime, db, learnWord, recordAttempt, reviewCard } from './db'

const now = new Date(2026, 11, 5, 10)
beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()))
})

test('check-in chỉ bật khi đạt mục tiêu ngày', async () => {
  await addStudyTime(9 * 60, 10, now)
  expect((await db.dailyLog.get('2026-12-05'))!.checkedIn).toBe(false)
  await addStudyTime(60, 10, now)
  expect((await db.dailyLog.get('2026-12-05'))!.checkedIn).toBe(true)
})

test('học một từ tạo 2 hướng thẻ, không đếm trùng', async () => {
  await learnWord('es.a1.hola', 'es', 10, now)
  await learnWord('es.a1.hola', 'es', 10, now)
  expect(await db.reviewStates.count()).toBe(2)
  expect((await db.dailyLog.get('2026-12-05'))!.newEs).toBe(1)
})

test('trả lời sai vào sổ lỗi; ôn đúng thì ra khỏi sổ và hẹn lại', async () => {
  await recordAttempt('zh.hsk1.ni', 'typing', false, 10, false, now)
  expect(await db.mistakes.count()).toBe(1)
  await learnWord('zh.hsk1.ni', 'zh', 10, now)
  const state = (await db.reviewStates.get('zh.hsk1.ni:recognize'))!
  await reviewCard(state, 'good', 10, now)
  expect(await db.mistakes.count()).toBe(0)
  expect((await db.reviewStates.get(state.id))!.due).toBeGreaterThan(now.getTime())
})
