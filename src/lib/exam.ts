import type { Entry } from '../content'
import type { Exercise, Sentence, Unit } from '../content/schema'
import { fresh, optionsFor, shuffle, type QuizItem } from './exercises'
import { tokens } from './sentences'

/** Thi thử cuối cấp (SPEC 6.5): ba phần như đề HSK/DELE, có giờ, đạt từ 60% */
export const EXAM_PASS = 0.6
export const SECTIONS = ['listening', 'reading', 'writing'] as const
export type Section = (typeof SECTIONS)[number]
/** Số câu mỗi phần và số phút làm bài */
export const PER_SECTION = 10
export const EXAM_MINUTES = 30

type Question = { q: { vi: string; en: string }; options: { vi: string; en: string }[]; answer: number }
export type ExamItem = { section: Section } & (
  | { kind: 'word'; item: QuizItem }
  | { kind: 'sentence'; line: Sentence; others: Sentence[] }
  | { kind: 'question'; lines: Sentence[]; question: Question }
  | { kind: 'cloze'; exercise: Extract<Exercise, { type: 'cloze' }> }
  | { kind: 'order'; text: string; vi: string; en: string }
)

/** Nhãn cấp như trên lộ trình: "A1" hoặc "HSK 1" */
export const levelOf = (unit: Unit) => (unit.lang === 'es' ? unit.level : `HSK ${unit.level}`)
/** Dùng trong đường dẫn và khóa lưu: "a1", "hsk1" */
export const levelSlug = (label: string) => label.toLowerCase().replace(/\s+/g, '')

const words = (pool: Entry[], kind: QuizItem['kind'], n: number, all: Entry[]): QuizItem[] =>
  shuffle(pool).slice(0, n).map((entry) => ({ kind, entry, options: optionsFor(entry, all) }))

/** Đề 30 câu lấy từ mọi Unit của cấp; phần nào thiếu câu thì bù bằng câu từ vựng */
export function examItems(levelUnits: Unit[], pool: Entry[], zhWords: Set<string>): ExamItem[] {
  const lang = levelUnits[0].lang
  const ids = new Set(levelUnits.map((u) => u.id))
  const own = pool.filter((e) => ids.has(e.unitId))
  const allLang = pool.filter((e) => e.lang === lang)
  // Mỗi từ chỉ hỏi một lần trong cả đề
  const unused = shuffle(own)
  const take = (n: number) => unused.splice(0, n)
  const fill = (items: ExamItem[], section: Section, kind: QuizItem['kind']): ExamItem[] =>
    [...items, ...words(take(PER_SECTION - items.length), kind, PER_SECTION, allLang).map((item) => ({ section, kind: 'word' as const, item }))]

  // Nghe: nửa nghe từ, nửa nghe câu rồi chọn nghĩa
  const lines = [...new Map([
    ...levelUnits.flatMap((u) => u.grammar.flatMap((g) => g.examples)),
    ...levelUnits.flatMap((u) => u.readings.flatMap((r) => r.lines)),
  ].map((s) => [s.vi, s])).values()]
  const heard = shuffle(lines).slice(0, PER_SECTION / 2).map((line): ExamItem => ({
    section: 'listening', kind: 'sentence', line, others: shuffle(lines.filter((s) => s.vi !== line.vi)).slice(0, 3),
  }))
  const listening = fill(heard, 'listening', 'listen')

  // Đọc: câu hỏi đọc hiểu (kèm bài đọc) và câu điền từ
  const questions = shuffle(levelUnits.flatMap((u) => u.readings.flatMap((r) => r.questions.map((question) => ({ lines: r.lines, question })))))
    .slice(0, 6).map((q): ExamItem => ({ section: 'reading', kind: 'question', ...q }))
  const cloze = shuffle(levelUnits.flatMap((u) => u.grammar.flatMap((g) => g.exercises)).filter((e) => e.type === 'cloze'))
    .slice(0, PER_SECTION - questions.length).map((exercise): ExamItem => ({ section: 'reading', kind: 'cloze', exercise }))
  const reading = fill([...questions, ...cloze], 'reading', 'meaning')

  // Viết: xếp câu và nhớ ra từ theo nghĩa
  const sentences = fresh(
    [...new Map([
      ...levelUnits.flatMap((u) => u.grammar.flatMap((g) => g.exercises)).filter((e) => e.type === 'order'),
      ...lines,
    ].filter((s) => tokens(lang, s.text, zhWords).length > 2 && tokens(lang, s.text, zhWords).length <= 12).map((s) => [s.text, s])).values()],
    [], (s) => s.text,
  ).slice(0, PER_SECTION / 2).map((s): ExamItem => ({ section: 'writing', kind: 'order', text: s.text, vi: s.vi, en: s.en }))
  const writing = fill(sentences, 'writing', 'term')

  // Giữ thứ tự từng phần như đề thật, trộn câu trong phần
  return [...shuffle(listening), ...shuffle(reading), ...shuffle(writing)]
}

export type ExamScore = { right: number; total: number; sections: Record<Section, { right: number; total: number }> }

/** Chấm điểm; câu chưa làm (hết giờ) tính là sai */
export function scoreExam(items: ExamItem[], answers: (boolean | undefined)[]): ExamScore {
  const sections = Object.fromEntries(SECTIONS.map((s) => [s, { right: 0, total: 0 }])) as ExamScore['sections']
  items.forEach((item, i) => {
    sections[item.section].total++
    if (answers[i]) sections[item.section].right++
  })
  const right = SECTIONS.reduce((n, s) => n + sections[s].right, 0)
  return { right, total: items.length, sections }
}

const pct = (part: { right: number; total: number }) => (part.total ? Math.round((100 * part.right) / part.total) : 0)

/** Phần yếu nhất (để gợi ý ôn), chỉ khi thấp hơn mức đạt */
export function weakest(score: ExamScore): Section | undefined {
  const low = SECTIONS.filter((s) => score.sections[s].total && score.sections[s].right / score.sections[s].total < EXAM_PASS)
  return low.sort((a, b) => pct(score.sections[a]) - pct(score.sections[b]))[0]
}

/** Lưu kết quả thành một lượt làm bài (đồng bộ như mọi lượt khác): "exam.es.a1:74:80:60:82" */
export const examRecord = (lang: string, label: string, score: ExamScore) =>
  [`exam.${lang}.${levelSlug(label)}`, pct(score), ...SECTIONS.map((s) => pct(score.sections[s]))].join(':')

export type ExamResult = { total: number; sections: Record<Section, number>; at: number }

export function parseRecord(wordId: string, at: number): { key: string; result: ExamResult } | undefined {
  const [key, total, ...parts] = wordId.split(':')
  if (!key.startsWith('exam.') || parts.length !== SECTIONS.length) return undefined
  return { key, result: { total: Number(total), at, sections: Object.fromEntries(SECTIONS.map((s, i) => [s, Number(parts[i])])) as Record<Section, number> } }
}

export { pct }
