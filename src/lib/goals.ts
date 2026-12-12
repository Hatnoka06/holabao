import { read, write } from '../storage'
import { dayKey } from './progress'

/** Số ngày check-in mỗi tuần mà người học chọn (1 đến 7) */
export const WEEK_GOAL_CHOICES = [1, 2, 3, 4, 5, 6, 7] as const

/** Tiến độ mục tiêu tuần: đếm ngày check-in có trong 7 ngày của tuần đang xem */
export function weekGoalProgress(checked: Set<string>, week: string[], goal: number) {
  const done = week.filter((day) => checked.has(day)).length
  return { done, goal, met: done >= goal, left: Math.max(0, goal - done) }
}

/**
 * Nhắc học trong app: đến giờ đã đặt, hôm nay chưa check-in, và hôm nay chưa nhắc lần nào.
 * `time` dạng "HH:MM"; null nghĩa là tắt nhắc.
 */
export function reminderDue({ now, time, checkedIn, shownOn }: { now: Date; time: string | null; checkedIn: boolean; shownOn: string | null }): boolean {
  if (!time || checkedIn) return false
  const [h, m] = time.split(':').map(Number)
  if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return false
  return shownOn !== dayKey(now)
}

// Cài đặt nằm trong localStorage, nên đọc được cả khi mất mạng (không cần Dexie)

export const readWeekGoal = (): number => {
  const n = Number(read('holabao.weekGoal'))
  return WEEK_GOAL_CHOICES.includes(n as (typeof WEEK_GOAL_CHOICES)[number]) ? n : 5
}
export const saveWeekGoal = (n: number) => write('holabao.weekGoal', String(n))

/** Giờ nhắc "HH:MM", hoặc null khi tắt */
export const readReminder = (): string | null => {
  const v = read('holabao.reminder')
  return v && /^\d{2}:\d{2}$/.test(v) ? v : null
}
export const saveReminder = (time: string | null) => write('holabao.reminder', time ?? '')
export const readReminderShown = (): string | null => read('holabao.reminderShown')
export const markReminderShown = (now: Date) => write('holabao.reminderShown', dayKey(now))
