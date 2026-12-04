import 'fake-indexeddb/auto'
import { beforeEach, expect, test } from 'vitest'
import { db, finishSkill, recordPractice, toggleFavorite } from './db'

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()))
})

test('luyện tập: được XP nhưng không vào Sổ lỗi sai của từ vựng', async () => {
  await recordPractice('grammar', 'zh.g1', false, 10)
  expect(await db.mistakes.count()).toBe(0)
  expect((await db.dailyLog.toArray())[0].xp).toBe(2)
})

test('xong một kỹ năng chỉ ghi một lần mỗi ngày', async () => {
  const now = new Date(2026, 11, 5, 9)
  await finishSkill('zh.hsk1.u01', 'writing', now)
  await finishSkill('zh.hsk1.u01', 'writing', now)
  expect(await db.attempts.where('wordId').equals('zh.hsk1.u01').count()).toBe(1)
})

test('thêm rồi bỏ yêu thích', async () => {
  expect(await toggleFavorite('es.a1.hola')).toBe(true)
  expect(await db.favorites.count()).toBe(1)
  expect(await toggleFavorite('es.a1.hola')).toBe(false)
  expect(await db.favorites.count()).toBe(0)
})
