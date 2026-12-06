// @vitest-environment node
import { expect, test } from 'vitest'
import { levelDates, pace } from './eta'

const DAY = 86_400_000
const now = Date.UTC(2026, 11, 6)

test('chưa đạt đủ 2 Unit thì chưa ước tính', () => {
  expect(pace([], now)).toBeUndefined()
  expect(pace([now - DAY], now)).toBeUndefined()
  // Unit đạt từ lâu không tính
  expect(pace([now - 60 * DAY, now - 50 * DAY], now)).toBeUndefined()
})

test('tốc độ lấy trên ít nhất 7 ngày', () => {
  expect(pace([now - DAY, now], now)).toBeCloseTo(2 / 7)
  expect(pace([now - 14 * DAY, now - 7 * DAY, now], now)).toBeCloseTo(3 / 14)
})

test('cộng dồn số Unit còn lại theo thứ tự cấp, bỏ qua cấp đã xong', () => {
  const dates = levelDates([{ level: 'A1', left: 0 }, { level: 'A2', left: 4 }, { level: 'B1', left: 6 }], 1 / 2, now)
  expect(dates.has('A1')).toBe(false)
  expect(dates.get('A2')).toBe(now + 8 * DAY)
  expect(dates.get('B1')).toBe(now + 20 * DAY)
  expect(levelDates([{ level: 'A2', left: 4 }], undefined, now).size).toBe(0)
})
