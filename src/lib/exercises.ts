import type { Entry } from '../content'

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

/** Đáp án nhiễu: cùng ngôn ngữ, ưu tiên cùng Unit và cùng loại từ, nghĩa không trùng */
export function optionsFor(entry: Entry, pool: Entry[]): Entry[] {
  const near = (e: Entry) => (e.unitId === entry.unitId ? 2 : 0) + (e.word.pos === entry.word.pos ? 1 : 0)
  const picked: Entry[] = [entry]
  for (const other of shuffle(pool.filter((e) => e.lang === entry.lang)).sort((a, b) => near(b) - near(a))) {
    if (picked.length === 4) break
    if (!picked.some((p) => p.word.vi === other.word.vi || p.term === other.term)) picked.push(other)
  }
  return shuffle(picked)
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
export function quizItems(words: Entry[], pool: Entry[], count = 10): QuizItem[] {
  const kinds = ['meaning', 'term', 'listen'] as const
  return shuffle(words)
    .slice(0, count)
    .map((entry, i) => ({ kind: kinds[i % 3], entry, options: optionsFor(entry, pool) }))
}
