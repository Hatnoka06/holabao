import type { DailyLog } from './db'

/** Hai chiều: `toLocal` là phần máy này cần ghi, `toRemote` là phần cần đẩy lên. */
export function mergeRows<T extends { updated_at: number }>(local: T[], remote: T[], key: (row: T) => string) {
  const mine = new Map(local.map((r) => [key(r), r]))
  const theirs = new Map(remote.map((r) => [key(r), r]))
  return {
    toLocal: remote.filter((r) => r.updated_at > (mine.get(key(r))?.updated_at ?? -1)),
    toRemote: local.filter((r) => r.updated_at > (theirs.get(key(r))?.updated_at ?? -1)),
  }
}

const NUMBERS = ['seconds', 'xp', 'newEs', 'newZh', 'updated_at'] as const

/** Nhật ký ngày: lấy số lớn hơn từng cột, để học trên hai máy cùng ngày không ghi đè nhau */
export function mergeDays(local: DailyLog[], remote: DailyLog[]) {
  const mine = new Map(local.map((r) => [r.date, r]))
  const theirs = new Map(remote.map((r) => [r.date, r]))
  const toLocal: DailyLog[] = []
  const toRemote: DailyLog[] = []
  for (const date of new Set([...mine.keys(), ...theirs.keys()])) {
    const a = mine.get(date)
    const b = theirs.get(date)
    const both = { ...(a ?? b)! }
    for (const n of NUMBERS) both[n] = Math.max(a?.[n] ?? 0, b?.[n] ?? 0)
    both.checkedIn = !!(a?.checkedIn || b?.checkedIn)
    const differs = (x?: DailyLog) => !x || x.checkedIn !== both.checkedIn || NUMBERS.some((n) => x[n] !== both[n])
    if (differs(a)) toLocal.push(both)
    if (differs(b)) toRemote.push(both)
  }
  return { toLocal, toRemote }
}
