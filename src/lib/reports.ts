import { useSyncExternalStore } from 'react'

/** Một lỗi nội dung người học tự ghi lại khi đang học (chỉ lưu trong máy) */
export type Report = { id: string; path: string; place: string; note: string; at: number }

const KEY = 'holabao.reports'
const listeners = new Set<() => void>()
let cache: Report[] | undefined

function load(): Report[] {
  if (cache) return cache
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    cache = Array.isArray(parsed) ? (parsed as Report[]) : []
  } catch {
    cache = []
  }
  return cache
}

function save(next: Report[]) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Bộ nhớ trình duyệt bị chặn: vẫn giữ trong phiên này
  }
  listeners.forEach((l) => l())
}

export function addReport(path: string, place: string, note: string, now = Date.now()) {
  const text = note.trim()
  if (!text) return
  save([{ id: `${now}-${Math.random().toString(36).slice(2, 7)}`, path, place, note: text, at: now }, ...load()])
}

export const removeReport = (id: string) => save(load().filter((r) => r.id !== id))
export const clearReports = () => save([])

/** Gộp các lỗi thành một đoạn chữ để dán gửi người soạn nội dung */
export const reportsText = (reports: Report[]) =>
  reports.map((r) => `- [${r.place}] ${r.path}\n  ${r.note.replace(/\n/g, '\n  ')}`).join('\n')

export function useReports() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    load,
    load,
  )
}

/** Chỉ dùng trong test */
export const resetReportsCache = () => void (cache = undefined)
