import { useLayoutEffect, useRef } from 'react'
import { animateWidth } from '../lib/motion'

/** Thanh tiến độ có chuyển động nhẹ (GSAP); giảm chuyển động thì đổi ngay */
export default function GoalBar({ label, now, max, percent }: { label: string; now: number; max: number; percent: number }) {
  const fill = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (fill.current) animateWidth(fill.current, percent)
  }, [percent])
  return (
    <span className="h-2 w-24 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={now}>
      <span ref={fill} className="block h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
    </span>
  )
}
