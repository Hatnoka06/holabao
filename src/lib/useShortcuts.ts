import { useEffect } from 'react'

/** Phím tắt máy tính (SPEC 6): 1 đến 4 chọn, Space lật/nghe, Enter kiểm tra */
export function useShortcuts() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.metaKey || event.ctrlKey) return
      const click = (selector: string) => {
        const element = document.querySelector<HTMLButtonElement>(selector)
        if (!element) return
        event.preventDefault()
        element.click()
      }
      if (/^[1-4]$/.test(event.key)) click(`[data-key="${event.key}"]`)
      else if (event.key === ' ') click('[data-flip], [data-speak]')
      else if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) click('[data-enter]')
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
}
