import { expect, test } from 'vitest'
import { entries, units, zhWords } from '../content'
import { quizItems } from './exercises'
import { quizWords } from './practice'
import { currentUnit, testItems, unlockedUnits, TEST_SIZE } from './unlock'

const zh = entries.filter((e) => e.lang === 'zh')

test('Unit đầu mỗi thứ tiếng luôn mở; Unit sau chỉ mở khi Unit trước đạt kiểm tra', () => {
  const es = units.find((u) => u.lang === 'es')!
  const fake = [es, { ...es, id: 'x.u02' }, { ...es, id: 'x.u03' }]
  expect([...unlockedUnits(fake, new Set())]).toEqual([])
  expect([...unlockedUnits(fake, new Set(['es.sounds']))]).toEqual([es.id])
  expect([...unlockedUnits(fake, new Set(['es.sounds', es.id]))]).toEqual([es.id, 'x.u02'])
  expect(currentUnit(fake, 'es', new Set([es.id]))?.id).toBe('x.u02')
  expect(currentUnit(units, 'zh', new Set())?.id).toBe('zh.hsk1.u01')
})

test('HSK 1 chỉ mở khi xong (hoặc bỏ qua) Pinyin và Hán tự nhập môn', () => {
  const zh = units.find((u) => u.lang === 'zh')!.id
  expect(unlockedUnits(units, new Set()).has(zh)).toBe(false)
  expect(unlockedUnits(units, new Set(['zh.pinyin'])).has(zh)).toBe(false)
  expect(unlockedUnits(units, new Set(['zh.pinyin', 'zh.hanzi'])).has(zh)).toBe(true)
})

test('kiểm tra cuối Unit: 12 câu gồm từ vựng, điền ngữ pháp, xếp câu', () => {
  for (const unit of units) {
    const words = entries.filter((e) => e.unitId === unit.id)
    const items = testItems(unit, words, entries, zhWords)
    expect(items).toHaveLength(TEST_SIZE)
    expect(new Set(items.map((i) => i.kind))).toEqual(new Set(['word', 'cloze', 'order']))
  }
  // Duyệt cả ~230 Unit; chạy song song với các test khác có thể quá 5 giây mặc định
}, 30_000)

test('chưa học từ nào thì lấy từ của Unit đang học; chế độ lỗi sai chỉ lấy từ sai', () => {
  const words = quizWords(entries, 'zh', { mode: 'all', learned: new Set(), mistakes: new Set(), unitId: 'zh.hsk1.u01' })
  expect(words.length).toBe(zh.filter((e) => e.unitId === 'zh.hsk1.u01').length)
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
