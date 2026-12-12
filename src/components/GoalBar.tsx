import { barFill } from '../lib/barFill'

/** Thanh tiến độ: phần màu trượt bằng transform, tắt khi người dùng bật giảm chuyển động */
export default function GoalBar({ label, now, max, percent }: { label: string; now: number; max: number; percent: number }) {
  return (
    <span className="h-2 w-24 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={now}>
      <span className="bar-fill block h-full w-full rounded-full bg-accent" style={barFill(percent)} />
    </span>
  )
}
