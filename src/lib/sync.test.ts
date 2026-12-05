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
