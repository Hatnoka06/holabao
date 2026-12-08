import type { EsWord, Unit, ZhWord } from './schema'

import { useSyncExternalStore } from 'react'
import type { Detail } from './split'

// Nội dung đã được `npm run validate:content` kiểm tra trước khi build.
// Phần nhẹ (từ, nghĩa, tên bài) tải ngay; phần nặng (câu ví dụ, chia động từ, ngữ pháp, bài đọc) tải ngầm theo cấp: xem split.ts
const files = import.meta.glob<Unit>(['/content/es/**/*.json', '/content/zh/**/*.json'], { eager: true, import: 'default', query: '?core' })
const details = import.meta.glob<Detail>(['/content/es/**/*.json', '/content/zh/**/*.json'], { import: 'default', query: '?detail' })

export const units: Unit[] = Object.values(files)
  .map((u) => ({ ...u, grammar: u.grammar ?? [], readings: u.readings ?? [] }))
  .sort((a, b) => a.id.localeCompare(b.id))

/* ===== Tải phần nặng ===== */

let ready = false
let loading: Promise<void> | undefined
const listeners = new Set<() => void>()

function merge(detail: Detail, unit: Unit) {
  for (const word of unit.words) Object.assign(word, detail.words[word.id] ?? {})
  unit.grammar = detail.grammar as Unit['grammar']
  unit.readings = detail.readings as Unit['readings']
}

/** Tải phần nặng của mọi cấp (song song, mỗi cấp một gói); gọi nhiều lần cũng chỉ tải một lần */
export function loadDetails(): Promise<void> {
  loading ??= (async () => {
    const byPath = new Map(Object.entries(files).map(([path, u]) => [path, units.find((x) => x.id === u.id)!]))
    await Promise.all(Object.entries(details).map(async ([path, load]) => merge(await load(), byPath.get(path)!)))
    ready = true
    for (const done of listeners) done()
  })()
  return loading
}

export const detailsReady = () => ready

/** true khi đã có câu ví dụ, ngữ pháp, bài đọc */
export function useContentReady(): boolean {
  return useSyncExternalStore(
    (done) => {
      listeners.add(done)
      return () => listeners.delete(done)
    },
    () => ready,
    () => ready,
  )
}

export type Lang2 = 'es' | 'zh'

export type Entry = {
  id: string
  lang: Lang2
  unitId: string
  levelLabel: string
  term: string
  /** Chữ hiển thị kèm mạo từ */
  display: string
  word: EsWord | ZhWord
}

export const entries: Entry[] = units.flatMap((unit): Entry[] =>
  unit.lang === 'es'
    ? unit.words.map((word) => ({
        id: word.id, lang: 'es' as const, unitId: unit.id, levelLabel: unit.level, term: word.word,
        display: word.article ? `${word.article} ${word.word}` : word.word, word,
      }))
    : unit.words.map((word) => ({
        id: word.id, lang: 'zh' as const, unitId: unit.id, levelLabel: `HSK ${unit.level}`, term: word.hanzi,
        display: word.hanzi, word,
      })),
)

/** Mọi từ tiếng Trung đã có, để cắt câu thành ô chữ */
export const zhWords = new Set(entries.filter((e) => e.lang === 'zh').map((e) => e.term))

export const byId = new Map(entries.map((e) => [e.id, e]))

/** Từ cùng khái niệm ở ngôn ngữ còn lại, để nối ES ↔ ZH */
export const twin = (entry: Entry) =>
  entries.find((e) => e.lang !== entry.lang && e.word.conceptId === entry.word.conceptId)
