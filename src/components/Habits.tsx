import { useEffect, useState } from 'react'
import { Card } from './Page'
import Choice from './Choice'
import { WEEK_GOAL_CHOICES, markReminderShown, readReminder, readReminderShown, readWeekGoal, reminderDue, saveReminder, saveWeekGoal } from '../lib/goals'
import { PREFS_EVENT } from '../lib/prefs'
import { useSettings } from '../settings'

/** Mục tiêu tuần và giờ nhắc học: lưu trên máy, dùng được khi mất mạng */
export default function Habits() {
  const { t } = useSettings()
  const [goal, setGoal] = useState(readWeekGoal)
  const [time, setTime] = useState<string | null>(readReminder)
  // Đăng nhập xong, cài đặt của tài khoản ghi vào máy: đọc lại để không hiện giá trị cũ
  useEffect(() => {
    const reload = () => {
      setGoal(readWeekGoal())
      setTime(readReminder())
    }
    window.addEventListener(PREFS_EVENT, reload)
    return () => window.removeEventListener(PREFS_EVENT, reload)
  }, [])
  return (
    <Card>
      <div className="flex flex-col gap-5">
        <div>
          <Choice
            legend={t('weekGoal')}
            name="weekGoal"
            value={String(goal)}
            onChange={(v) => {
              const n = Number(v)
              saveWeekGoal(n)
              setGoal(n)
            }}
            options={WEEK_GOAL_CHOICES.map((n) => ({ value: String(n), label: String(n) }))}
          />
          <p className="mt-2 text-base text-text-muted">{t('weekGoalHelp')}</p>
        </div>
        <div className="flex flex-col gap-2">
          <label className="flex min-h-11 items-center justify-between gap-3 font-bold">
            {t('reminder')}
            <input
              type="checkbox"
              className="size-6 accent-accent"
              checked={time !== null}
              onChange={(e) => {
                const next = e.target.checked ? '20:00' : null
                saveReminder(next)
                setTime(next)
              }}
            />
          </label>
          {time !== null && (
            <label className="flex min-h-11 items-center justify-between gap-3">
              <span className="text-base">{t('reminderAt')}</span>
              <input
                type="time"
                className="min-h-11 rounded-button border-2 border-line bg-card px-3"
                value={time}
                onChange={(e) => {
                  if (!e.target.value) return
                  saveReminder(e.target.value)
                  setTime(e.target.value)
                }}
              />
            </label>
          )}
          <p className="text-base text-text-muted">{t('reminderHelp')}</p>
        </div>
      </div>
    </Card>
  )
}

/** Dải nhắc học trong Hôm nay: chỉ hiện khi đến giờ đã đặt và hôm nay chưa học */
export function ReminderBanner({ checkedIn }: { checkedIn: boolean }) {
  const { t } = useSettings()
  const [dismissed, setDismissed] = useState(false)
  const now = new Date()
  const due = !dismissed && reminderDue({ now, time: readReminder(), checkedIn, shownOn: readReminderShown() })
  if (!due) return null
  return (
    <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-tint-butter p-4 text-[var(--c-text-light)] dark:bg-tint-butter/15 dark:text-text">
      <p className="text-base font-bold">{t('reminderBanner')}</p>
      <button
        type="button"
        className="min-h-11 rounded-button px-4 font-bold underline"
        onClick={() => {
          markReminderShown(now)
          setDismissed(true)
        }}
      >
        {t('reminderDismiss')}
      </button>
    </div>
  )
}
