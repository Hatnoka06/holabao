// @vitest-environment node
import 'fake-indexeddb/auto'
import { beforeEach, expect, test } from 'vitest'
import { db, learnWord, recordAttempt, reviewCard, toggleFavorite } from './db'
import { syncAll, type Remote, type Row } from './sync'

function fakeServer() {
  const tables = new Map<string, Map<string, Row>>()
  const table = (name: string) => tables.get(name) ?? tables.set(name, new Map()).get(name)!
  const remote: Remote = {
    all: async (name) => JSON.parse(JSON.stringify([...table(name).values()])),
    upsert: async (name, rows, conflict) => {
      for (const row of rows) table(name).set(conflict.split(',').map((c) => row[c]).join('|'), JSON.parse(JSON.stringify(row)))
    },
  }
  return { remote, table }
}

const wipe = () => Promise.all(db.tables.map((t) => t.clear()))
const at = (h: number) => new Date(2026, 11, 5, h)
beforeEach(async () => void (await wipe()))

test('máy mới nhận đủ tiến độ của máy cũ, không nhân đôi lịch sử', async () => {
  const { remote, table } = fakeServer()
  await learnWord('es.a1.hola', 'es', 10, at(8))
  await recordAttempt('es.a1.hola', 'typing', false, 10, false, at(9))
  await toggleFavorite('es.a1.hola', at(9))
  await syncAll(remote, 'u1')
  await syncAll(remote, 'u1')
  expect(table('attempts').size).toBe(1)

  await wipe()
  await syncAll(remote, 'u1')
  await syncAll(remote, 'u1')
  expect(await db.reviewStates.count()).toBe(2)
  expect(await db.attempts.count()).toBe(1)
  expect(await db.mistakes.count()).toBe(1)
  expect(await db.favorites.count()).toBe(1)
  expect((await db.dailyLog.get('2026-12-05'))!.newEs).toBe(1)
  const state = (await db.reviewStates.get('es.a1.hola:recognize'))!
  expect(state.card.due).toBeInstanceOf(Date)
  await reviewCard(state, 'good', 10, at(10))
})

test('bỏ yêu thích ở máy này thì máy kia cũng bỏ', async () => {
  const { remote, table } = fakeServer()
  await toggleFavorite('es.a1.hola', at(8))
  await syncAll(remote, 'u1')
  await toggleFavorite('es.a1.hola', at(9))
  await syncAll(remote, 'u1')
  expect([...table('favorites').values()][0].deleted).toBe(true)
  expect(await db.favorites.count()).toBe(0)

  // máy khác còn giữ bản cũ
  await wipe()
  await db.favorites.put({ wordId: 'es.a1.hola', updated_at: at(8).getTime() })
  await syncAll(remote, 'u1')
  expect(await db.favorites.count()).toBe(0)
})

test('số giây học lẻ (máy cũ đã lưu 99.71) vẫn đẩy lên được: máy chủ chỉ nhận số nguyên', async () => {
  const { remote, table } = fakeServer()
  const strict: Remote = {
    ...remote,
    upsert: async (name, rows, conflict) => {
      for (const row of rows)
        for (const [k, v] of Object.entries(row)) if (typeof v === 'number' && !Number.isInteger(v)) throw new Error(`${name}.${k} không phải số nguyên`)
      await remote.upsert(name, rows, conflict)
    },
  }
  await db.dailyLog.put({ date: '2026-12-05', seconds: 99.71, xp: 0, newEs: 0, newZh: 0, checkedIn: false, updated_at: at(8).getTime() })
  await toggleFavorite('es.a1.hola', at(9))
  await syncAll(strict, 'u1')
  expect([...table('daily_log').values()][0].seconds).toBe(100)
  expect(table('favorites').size).toBe(1)
})

test('một bảng bị máy chủ từ chối thì các bảng khác vẫn đồng bộ, lỗi nói rõ bảng nào', async () => {
  const { remote, table } = fakeServer()
  const flaky: Remote = {
    ...remote,
    upsert: async (name, rows, conflict) => {
      if (name === 'daily_log') throw { message: 'bị từ chối' }
      await remote.upsert(name, rows, conflict)
    },
  }
  await learnWord('es.a1.hola', 'es', 10, at(8))
  await toggleFavorite('es.a1.hola', at(9))
  await expect(syncAll(flaky, 'u1')).rejects.toThrow('daily_log: bị từ chối')
  expect(table('review_states').size).toBe(2)
  expect(table('favorites').size).toBe(1)
})
