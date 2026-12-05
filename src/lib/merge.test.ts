import { describe, expect, it } from 'vitest'
import { mergeDays, mergeRows } from './merge'

const row = (id: string, updated_at: number, extra = {}) => ({ id, updated_at, ...extra })

describe('mergeRows: bản có updated_at mới hơn thắng', () => {
  it('mỗi bên nhận phần mới của bên kia', () => {
    const local = [row('a', 5), row('b', 1), row('c', 3)]
    const remote = [row('a', 2), row('b', 9), row('d', 4)]
    const { toLocal, toRemote } = mergeRows(local, remote, (r) => r.id)
    expect(toLocal.map((r) => r.id).sort()).toEqual(['b', 'd'])
    expect(toRemote.map((r) => r.id).sort()).toEqual(['a', 'c'])
  })

  it('bằng nhau thì không làm gì', () => {
    expect(mergeRows([row('a', 1)], [row('a', 1)], (r) => r.id)).toEqual({ toLocal: [], toRemote: [] })
  })

  it('xóa mới hơn thì thắng bản cũ', () => {
    const { toLocal } = mergeRows([row('a', 1)], [row('a', 2, { deleted: true })], (r) => r.id)
    expect(toLocal).toEqual([row('a', 2, { deleted: true })])
  })
})

describe('mergeDays: hai máy cùng ngày không làm mất phút học', () => {
  const day = (seconds: number, xp: number, updated_at: number, checkedIn = false) =>
    ({ date: '2026-12-05', seconds, xp, newEs: 0, newZh: 0, checkedIn, updated_at })

  it('lấy số lớn hơn của từng cột', () => {
    const { toLocal, toRemote } = mergeDays([day(600, 10, 1, true)], [day(300, 50, 2)])
    const expected = day(600, 50, 2, true)
    expect(toLocal).toEqual([expected])
    expect(toRemote).toEqual([expected])
  })

  it('giống nhau thì không đẩy gì', () => {
    expect(mergeDays([day(1, 1, 1)], [day(1, 1, 1)])).toEqual({ toLocal: [], toRemote: [] })
  })
})
