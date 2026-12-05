// @vitest-environment node
import { expect, test } from 'vitest'
import { entries, units, zhWords } from '../content'
import { fresh, grammarItems, optionsFor, reask, buildSteps } from './exercises'
import { testItems } from './unlock'

const es = entries.filter((e) => e.lang === 'es')
const unit = units.find((u) => u.id === 'zh.hsk1.u01')!

test('fresh đưa mục chưa dùng lên trước', () => {
  expect(fresh([1, 2, 3, 4], [1, 2], (n) => n).slice(0, 2).sort()).toEqual([3, 4])
})

test('hỏi lại câu sai thì đổi đáp án nhiễu', () => {
  const step = buildSteps(es.slice(0, 5), es).find((s) => s.kind === 'choose')!
  if (step.kind !== 'choose') throw new Error('thiếu câu chọn')
  const again = reask(step, es)
  if (again.kind !== 'choose') throw new Error('đổi dạng câu')
  expect(again.entry).toBe(step.entry)
  expect(again.options).toContain(step.entry)
  expect(again.options.filter((o) => step.options.includes(o))).toEqual([step.entry])
  expect(optionsFor(step.entry, es, step.options)).toHaveLength(4)
})

test('làm lại bài kiểm tra thì ra câu điền khác', () => {
  const words = entries.filter((e) => e.unitId === unit.id)
  const first = testItems(unit, words, entries, zhWords)
  const second = testItems(unit, words, entries, zhWords, first)
  const clozes = (items: typeof first) => items.flatMap((i) => (i.kind === 'cloze' ? [i.exercise] : []))
  expect(clozes(second).filter((e) => clozes(first).includes(e))).toEqual([])
})

test('bài ngữ pháp giữ đủ số câu', () => {
  const total = unit.grammar.reduce((n, g) => n + g.exercises.length, 0)
  expect(grammarItems(unit, zhWords)).toHaveLength(total)
})
