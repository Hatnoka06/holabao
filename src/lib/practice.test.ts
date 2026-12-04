import { expect, test } from 'vitest'
import { entries, units } from '../content'
import { quizItems } from './exercises'
import { currentUnit, quizWords } from './practice'

const zh = entries.filter((e) => e.lang === 'zh')

test('Unit đang học là Unit còn từ chưa học', () => {
  expect(currentUnit(units, entries, 'zh', new Set())?.id).toBe('zh.hsk1.u01')
  expect(currentUnit(units, entries, 'es', new Set())?.lang).toBe('es')
})

test('chưa học từ nào thì lấy từ của Unit đang học; chế độ lỗi sai chỉ lấy từ sai', () => {
  const words = quizWords(entries, 'zh', { mode: 'all', learned: new Set(), mistakes: new Set(), unitId: 'zh.hsk1.u01' })
  expect(words.length).toBe(zh.length)
  const one = zh[0].id
  expect(quizWords(entries, 'zh', { mode: 'mistakes', learned: new Set(), mistakes: new Set([one]), unitId: '' }).map((e) => e.id)).toEqual([one])
})

test('kiểm tra nhanh: 10 câu, đủ ba kiểu, mỗi câu 4 lựa chọn có đáp án đúng', () => {
  const items = quizItems(zh, entries)
  expect(items).toHaveLength(10)
  expect(new Set(items.map((i) => i.kind))).toEqual(new Set(['meaning', 'term', 'listen']))
  for (const item of items) {
    expect(item.options).toHaveLength(4)
    expect(item.options.some((o) => o.id === item.entry.id)).toBe(true)
  }
})
