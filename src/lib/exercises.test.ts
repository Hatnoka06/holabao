// @vitest-environment node
import { expect, test } from 'vitest'
import { entries } from '../content'
import { buildSteps } from './exercises'
import { splitPinyin, toneOf } from './pinyin'

const es = entries.filter((e) => e.lang === 'es')

test('bài học trộn ít nhất 4 dạng và giới thiệu từ trước khi hỏi', () => {
  const steps = buildSteps(es.slice(0, 4), es)
  expect(new Set(steps.map((s) => s.kind)).size).toBeGreaterThanOrEqual(4)
  expect(steps.slice(0, 4).every((s) => s.kind === 'intro')).toBe(true)
})

test('trắc nghiệm có 4 đáp án khác nhau, gồm đáp án đúng', () => {
  for (const step of buildSteps(es.slice(0, 5), es)) {
    if (step.kind !== 'choose' && step.kind !== 'listen') continue
    expect(new Set(step.options.map((o) => o.id)).size).toBe(4)
    expect(step.options).toContain(step.entry)
    expect(new Set(step.options.map((o) => o.word.vi)).size).toBe(4)
  }
})

test('tách âm tiết pinyin và nhận thanh', () => {
  expect(splitPinyin('xuéshēng')).toEqual(['xué', 'shēng'])
  expect(splitPinyin('Zhōngguó')).toEqual(['Zhōng', 'guó'])
  expect(splitPinyin('nǐ hǎo')).toEqual(['nǐ', ' ', 'hǎo'])
  expect(splitPinyin('lǎoshī')).toEqual(['lǎo', 'shī'])
  expect(splitPinyin('péngyou')).toEqual(['péng', 'you'])
  expect(['mā', 'má', 'mǎ', 'mà', 'ma'].map(toneOf)).toEqual([1, 2, 3, 4, 0])
})
