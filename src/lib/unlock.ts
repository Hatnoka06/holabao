import type { Entry } from '../content'
import type { Exercise, Unit } from '../content/schema'
import { fresh, quizItems, shuffle, type QuizItem } from './exercises'
import { tokens } from './sentences'

/** Đạt từ 80% mới mở Unit sau (SPEC 10.8) */
export const PASS = 0.8
export const TEST_SIZE = 12

/** Phần nhập môn phải xong (hoặc bỏ qua) trước Unit đầu tiên của thứ tiếng đó */
export const GATES: Record<'es' | 'zh', string[]> = { es: ['es.sounds'], zh: ['zh.pinyin', 'zh.hanzi'] }

/** Unit được mở: Unit đầu của mỗi thứ tiếng (sau phần nhập môn), và Unit ngay sau một Unit đã đạt kiểm tra */
export function unlockedUnits(units: Unit[], passed: Set<string>): Set<string> {
  const open = new Set<string>()
  for (const lang of ['es', 'zh'] as const) {
    const own = units.filter((u) => u.lang === lang)
    own.forEach((unit, i) => {
      if (i === 0 ? GATES[lang].every((g) => passed.has(g)) : passed.has(own[i - 1].id)) open.add(unit.id)
    })
  }
  return open
}

/** Unit đang học: Unit đầu tiên chưa đạt kiểm tra (luôn đang mở), hết thì Unit cuối */
export function currentUnit(units: Unit[], lang: 'es' | 'zh', passed: Set<string>): Unit | undefined {
  const own = units.filter((u) => u.lang === lang)
  return own.find((u) => !passed.has(u.id)) ?? own[own.length - 1]
}

export type TestItem = { kind: 'word'; item: QuizItem } | { kind: 'cloze'; exercise: Extract<Exercise, { type: 'cloze' }> } | { kind: 'order'; text: string; vi: string; en: string }

/** 12 câu: tối đa 3 câu điền, 3 câu xếp câu, còn lại là từ vựng (nhìn, nhớ, nghe) */
export function testItems(unit: Unit, words: Entry[], pool: Entry[], zhWords: Set<string>, previous: TestItem[] = []): TestItem[] {
  // Làm lại: ưu tiên câu và từ chưa gặp ở lượt trước
  const usedCloze = previous.flatMap((p) => (p.kind === 'cloze' ? [p.exercise.before + p.exercise.after] : []))
  const usedOrder = previous.flatMap((p) => (p.kind === 'order' ? [p.text] : []))
  const exercises = unit.grammar.flatMap((g) => g.exercises)
  const cloze = fresh(exercises.filter((e) => e.type === 'cloze'), usedCloze, (e) => e.before + e.after).slice(0, 3).map((exercise) => ({ kind: 'cloze' as const, exercise }))
  const sentences = [
    ...exercises.filter((e) => e.type === 'order'),
    ...unit.readings.flatMap((r) => r.lines).filter((l) => tokens(unit.lang, l.text, zhWords).length > 2),
  ]
  const order = fresh([...new Map(sentences.map((s) => [s.text, s])).values()], usedOrder, (s) => s.text).slice(0, 3)
    .map((s) => ({ kind: 'order' as const, text: s.text, vi: s.vi, en: s.en }))
  const vocab = quizItems(words, pool, TEST_SIZE - cloze.length - order.length, previous.flatMap((p) => (p.kind === 'word' ? [p.item] : []))).map((item) => ({ kind: 'word' as const, item }))
  // Từ vựng trước cho quen tay, rồi trộn phần còn lại
  return [...vocab.slice(0, 4), ...shuffle([...vocab.slice(4), ...cloze, ...order])]
}
