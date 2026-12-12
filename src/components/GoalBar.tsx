/** Thanh tiến độ: độ rộng đổi bằng CSS transition (200ms), tắt khi người dùng bật giảm chuyển động */
export default function GoalBar({ label, now, max, percent }: { label: string; now: number; max: number; percent: number }) {
  return (
    <span className="h-2 w-24 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={now}>
      <span className="block h-full rounded-full bg-accent transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${percent}%` }} />
    </span>
  )
}
