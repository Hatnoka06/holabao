import type { EsWord, Unit, ZhWord } from './schema'

// Nội dung đã được `npm run validate:content` kiểm tra trước khi build
const files = import.meta.glob<Unit>(['/content/es/**/*.json', '/content/zh/**/*.json'], { eager: true, import: 'default' })

export const units: Unit[] = Object.values(files)
  .map((u) => ({ ...u, grammar: u.grammar ?? [], readings: u.readings ?? [] }))
  .sort((a, b) => a.id.localeCompare(b.id))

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
