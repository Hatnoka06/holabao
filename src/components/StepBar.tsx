import { barFill } from '../lib/barFill'

/** Thanh tiến độ của màn làm bài: dày, bo tròn, luôn thấy một mẩu ở câu đầu, vệt sáng phía trên cho có khối */
export default function StepBar({ now, max, className = 'flex-1' }: { now: number; max: number; className?: string }) {
  return (
    <div role="progressbar" aria-valuenow={now} aria-valuemin={0} aria-valuemax={max} className={`h-4 overflow-hidden rounded-full bg-line ${className}`}>
      <div className="bar-fill h-full w-full rounded-full bg-accent shadow-fill" style={barFill((100 * now) / max, 1)} />
    </div>
  )
}
