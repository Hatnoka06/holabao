import { useEffect, useRef } from 'react'

/** Sang câu mới mà đang cuộn ở dưới (xem đáp án) thì đưa về đầu câu, không nhảy lung tung */
export function useKeepTop(index: number) {
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const el = ref.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
  }, [index])
  return ref
}
