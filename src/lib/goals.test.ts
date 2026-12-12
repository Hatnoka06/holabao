import { beforeEach, expect, test } from 'vitest'
import { readReminder, readWeekGoal, reminderDue, saveReminder, saveWeekGoal, weekGoalProgress, WEEK_GOAL_CHOICES } from './goals'

// Mục tiêu tuần: số ngày check-in trong tuần (theo thứ Hai). Chỉ đọc dữ liệu đã có, không cần mạng.
const week = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13']

test('đếm ngày check-in trong tuần và báo đã đạt mục tiêu', () => {
  const checked = new Set(['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'])
  expect(weekGoalProgress(checked, week, 5)).toEqual({ done: 5, goal: 5, met: true, left: 0 })
})

test('chưa đạt thì báo còn thiếu bao nhiêu ngày', () => {
  const checked = new Set(['2026-12-07', '2026-12-12'])
  expect(weekGoalProgress(checked, week, 5)).toEqual({ done: 2, goal: 5, met: false, left: 3 })
})

test('ngày ngoài tuần không được tính', () => {
  const checked = new Set(['2026-12-01', '2026-12-02'])
  expect(weekGoalProgress(checked, week, 3).done).toBe(0)
})

test('mục tiêu tuần chỉ nhận 1 đến 7 ngày', () => {
  expect(WEEK_GOAL_CHOICES).toEqual([1, 2, 3, 4, 5, 6, 7])
})

test('nhắc học: đến giờ, chưa check-in hôm nay, chưa nhắc hôm nay', () => {
  const at = new Date(2026, 11, 13, 20, 30)
  expect(reminderDue({ now: at, time: '20:00', checkedIn: false, shownOn: null })).toBe(true)
})

test('nhắc học: chưa đến giờ thì không nhắc', () => {
  const at = new Date(2026, 11, 13, 19, 59)
  expect(reminderDue({ now: at, time: '20:00', checkedIn: false, shownOn: null })).toBe(false)
})

test('nhắc học: đã check-in hôm nay thì không nhắc', () => {
  const at = new Date(2026, 11, 13, 21, 0)
  expect(reminderDue({ now: at, time: '20:00', checkedIn: true, shownOn: null })).toBe(false)
})

test('nhắc học: đã nhắc hôm nay rồi thì không nhắc lại', () => {
  const at = new Date(2026, 11, 13, 21, 0)
  expect(reminderDue({ now: at, time: '20:00', checkedIn: false, shownOn: '2026-12-13' })).toBe(false)
})

test('nhắc học tắt (không có giờ) thì không bao giờ nhắc', () => {
  const at = new Date(2026, 11, 13, 21, 0)
  expect(reminderDue({ now: at, time: null, checkedIn: false, shownOn: null })).toBe(false)
})

beforeEach(() => localStorage.clear())

test('mục tiêu tuần mặc định 5 và lưu được', () => {
  expect(readWeekGoal()).toBe(5)
  saveWeekGoal(3)
  expect(readWeekGoal()).toBe(3)
})

test('giờ nhắc lưu được; tắt thì đọc về null; giá trị hỏng cũng về null', () => {
  saveReminder('19:30')
  expect(readReminder()).toBe('19:30')
  saveReminder(null)
  expect(readReminder()).toBeNull()
  localStorage.setItem('holabao.reminder', 'abc')
  expect(readReminder()).toBeNull()
})
