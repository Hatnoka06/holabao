import { useLayoutEffect, useRef } from 'react'
import { animateWidth } from '../lib/motion'

/** Thanh tiến độ có chuyển động nhẹ (GSAP); giảm chuyển động thì đổi ngay */
export default function GoalBar({ label, now, max, percent }: { label: string; now: number; max: number; percent: number }) {
  const fill = useRef<HTMLSpanElement>(null)
  const shown = useRef(false)
  // Độ rộng do hiệu ứng điều khiển, không đặt qua style của React: nếu không, React đã gán độ rộng mới trước khi GSAP chạy
  useLayoutEffect(() => {
    if (!fill.current) return
    if (shown.current) animateWidth(fill.current, percent)
    else fill.current.style.width = `${percent}%`
    shown.current = true
  }, [percent])
  return (
    <span className="h-2 w-24 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={now}>
      <span ref={fill} className="block h-full rounded-full bg-accent" />
    </span>
  )
}
