import { useEffect, useState } from 'react'
import { read, write } from '../storage'

// Nhớ chỗ đang học khi chuyển sang mục khác hoặc đóng app (giữ 7 ngày)
const PREFIX = 'holabao.resume.'
const KEEP = 7 * 86_400_000

export function loadResume<T>(key: string): T | undefined {
  try {
    const saved = JSON.parse(read(PREFIX + key) ?? 'null') as { at: number; value: T } | null
    return saved && Date.now() - saved.at < KEEP ? saved.value : undefined
  } catch {
    return undefined
  }
}

export function saveResume(key: string, value: unknown) {
  write(PREFIX + key, value === undefined ? 'null' : JSON.stringify({ at: Date.now(), value }))
}

/** Như useState nhưng ghi nhớ; `keep` trả false thì xóa bản nhớ (chưa bắt đầu hoặc đã xong) */
export function useResumable<T>(key: string, init: () => T, keep: (value: T) => boolean = () => true) {
  const [value, setValue] = useState<T>(() => loadResume<T>(key) ?? init())
  useEffect(() => {
    saveResume(key, keep(value) ? value : undefined)
  }, [key, value])
  return [value, setValue] as const
}
