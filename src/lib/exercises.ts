import type { Entry } from '../content'
import type { Exercise, Unit } from '../content/schema'
import { tokens } from './sentences'
import { genderInfo } from './gender'

export type Step =
  | { kind: 'intro'; entry: Entry }
  | { kind: 'choose' | 'listen'; entry: Entry; options: Entry[] }
  | { kind: 'type'; entry: Entry }
  | { kind: 'match'; entries: Entry[] }

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Xáo trộn, mục chưa dùng ở lượt trước đứng trước (để làm lại ra câu khác) */
export function fresh<T>(items: T[], used: unknown[], key: (item: T) => unknown): T[] {
  const seen = new Set(used)
  return shuffle(items).sort((a, b) => Number(seen.has(key(a))) - Number(seen.has(key(b))))
}

/** Đáp án nhiễu: cùng ngôn ngữ, ưu tiên cùng Unit và cùng loại từ, nghĩa không trùng; `avoid` để sau cùng */
export function optionsFor(entry: Entry, pool: Entry[], avoid: Entry[] = []): Entry[] {
  const old = new Set(avoid.map((e) => e.id))
  const near = (e: Entry) => (old.has(e.id) ? -4 : 0) + (e.unitId === entry.unitId ? 2 : 0) + (e.word.pos === entry.word.pos ? 1 : 0)
  const picked: Entry[] = [entry]
  for (const other of shuffle(pool.filter((e) => e.lang === entry.lang)).sort((a, b) => near(b) - near(a))) {
    if (picked.length === 4) break
    if (!picked.some((p) => p.word.vi === other.word.vi || p.term === other.term)) picked.push(other)
  }
  return shuffle(picked)
}

/** Câu hỏi lại sau khi sai: cùng từ, bộ đáp án khác */
export function reask(step: Step, pool: Entry[]): Step {
  return step.kind === 'choose' || step.kind === 'listen' ? { ...step, options: optionsFor(step.entry, pool, step.options) } : step
}

export function buildSteps(words: Entry[], pool: Entry[]): Step[] {
  const intro: Step[] = words.map((entry) => ({ kind: 'intro', entry }))
  const choose: Step[] = shuffle(words).map((entry) => ({ kind: 'choose', entry, options: optionsFor(entry, pool) }))
  const listen: Step[] = shuffle(words).map((entry) => ({ kind: 'listen', entry, options: optionsFor(entry, pool) }))
  const typing: Step[] = shuffle(words).map((entry) => ({ kind: 'type', entry }))
  // Ghép cặp cần ít nhất 2 từ khác nghĩa
  const pairs = [...new Map(words.map((e) => [e.word.vi, e])).values()].slice(0, 5)
  const match: Step[] = pairs.length > 1 ? [{ kind: 'match', entries: pairs }] : []
  return [...intro, ...choose, ...match, ...listen, ...typing]
}

export type QuizItem = { kind: 'meaning' | 'term' | 'listen'; entry: Entry; options: Entry[] }

/** Kiểm tra nhanh: tối đa `count` câu, xoay vòng ba kiểu (nhìn từ, nhớ từ, nghe) */
export function quizItems(words: Entry[], pool: Entry[], count = 10, previous: QuizItem[] = []): QuizItem[] {
  const kinds = ['meaning', 'term', 'listen'] as const
  return shuffle(fresh(words, previous.map((p) => p.entry.id), (e) => e.id).slice(0, count))
    .map((entry, i) => ({ kind: kinds[i % 3], entry, options: optionsFor(entry, pool) }))
}

type GrammarPoint = Unit['grammar'][number]
export type GrammarItem = { point: GrammarPoint; exercise: Exercise }

/** Bài tập ngữ pháp trộn thứ tự; câu xếp ô lấy ngẫu nhiên từ bài tập hoặc câu ví dụ của điểm đó */
/**
 * Câu "el hay la?" tự sinh từ danh từ của Unit, để luyện giống của từng từ.
 * Ưu tiên từ chưa hỏi ở lượt trước; giải thích vì sao nằm trong bài Giống đực/cái của Sổ tay.
 */
export function genderItems(unit: Unit, previous: GrammarItem[] = [], count = 4): GrammarItem[] {
  if (unit.lang !== 'es') return []
  const nouns = unit.words.filter((w) => w.pos === 'noun' && w.article && genderInfo(w) && !w.word.includes(' '))
  if (nouns.length < 2) return []
  const asked = new Set(previous.flatMap((p) => (p.point.id.endsWith('.auto-genero') && p.exercise.type === 'cloze' ? [p.exercise.after.trim()] : [])))
  const point: GrammarPoint = {
    id: `${unit.id}.g.auto-genero`,
    title: { vi: 'Giống đực hay giống cái? (el / la)', en: 'Masculine or feminine? (el / la)' },
    pattern: 'el + giống đực · la + giống cái',
    explain: { vi: 'Chọn mạo từ đúng cho từng danh từ của Unit.', en: 'Pick the right article for each noun in this unit.' },
    examples: [{ text: 'el libro · la mesa', vi: 'quyển sách · cái bàn', en: 'the book · the table' }],
    exercises: [],
    needsReview: false,
  }
  return fresh(nouns, [...asked], (w) => w.word)
    .slice(0, count)
    .map((w) => ({ point, exercise: { type: 'cloze' as const, before: '', after: ` ${w.word}`, answer: w.article!, options: ['el', 'la'], vi: w.vi, en: w.en } }))
}

export function grammarItems(unit: Unit, zhWords: Set<string>, previous: GrammarItem[] = []): GrammarItem[] {
  const used = previous.flatMap((p) => (p.exercise.type === 'order' ? [p.exercise.text] : []))
  return shuffle(
    [...genderItems(unit, previous), ...unit.grammar.flatMap((point) => {
      const own = point.exercises.flatMap((e) => (e.type === 'order' ? [{ text: e.text, vi: e.vi, en: e.en }] : []))
      const pool = fresh(
        [...own, ...point.examples.map((l) => ({ text: l.text, vi: l.vi, en: l.en }))].filter((l) => tokens(unit.lang, l.text, zhWords).length > 2),
        used,
        (l) => l.text,
      )
      let next = 0
      return point.exercises.map((exercise) => {
        const line = exercise.type === 'order' ? pool[next++] : undefined
        return { point, exercise: line ? { type: 'order' as const, ...line } : exercise }
      })
    })],
  )
}
