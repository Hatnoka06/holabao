/** Thanh tiến độ của màn làm bài: dày, bo tròn, luôn thấy một mẩu ở câu đầu, vệt sáng phía trên cho có khối */
export default function StepBar({ now, max, className = 'flex-1' }: { now: number; max: number; className?: string }) {
  return (
    <div role="progressbar" aria-valuenow={now} aria-valuemin={0} aria-valuemax={max} className={`h-4 overflow-hidden rounded-full bg-line ${className}`}>
      <div className="h-full min-w-4 rounded-full bg-accent shadow-[inset_0_3px_0_rgb(255_255_255/0.3)] transition-[width] duration-300 ease-out" style={{ width: `${(100 * now) / max}%` }} />
    </div>
  )
}
