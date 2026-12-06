// @vitest-environment node
import { expect, test } from 'vitest'
import { entries, units, zhWords } from '../content'
import { EXAM_PASS, examItems, examRecord, levelOf, parseRecord, PER_SECTION, scoreExam, SECTIONS, weakest } from './exam'

const levels = [...new Set(units.map((u) => `${u.lang}|${levelOf(u)}`))]

test('mọi cấp đều ra đủ 30 câu, mỗi phần 10 câu, đúng thứ tự Nghe → Đọc → Viết', () => {
  for (const key of levels) {
    const own = units.filter((u) => `${u.lang}|${levelOf(u)}` === key)
    const items = examItems(own, entries, zhWords)
    expect(items, key).toHaveLength(PER_SECTION * 3)
    SECTIONS.forEach((s, i) => expect(items.slice(i * PER_SECTION, (i + 1) * PER_SECTION).every((it) => it.section === s), key).toBe(true))
    // Câu từ vựng không lặp từ, và chỉ lấy từ của đúng cấp
    const ids = new Set(own.map((u) => u.id))
    const asked = items.flatMap((it) => (it.kind === 'word' ? [it.item.entry] : []))
    expect(new Set(asked.map((e) => e.id)).size, key).toBe(asked.length)
    expect(asked.every((e) => ids.has(e.unitId)), key).toBe(true)
  }
})

test('đề có câu nghe câu, đọc hiểu và xếp câu khi cấp có bài đọc', () => {
  const a1 = units.filter((u) => u.lang === 'es' && u.level === 'A1')
  const kinds = new Set(examItems(a1, entries, zhWords).map((it) => it.kind))
  for (const k of ['sentence', 'question', 'order']) expect(kinds).toContain(k)
})

test('chấm điểm theo phần, câu bỏ trống tính sai, chỉ ra phần yếu', () => {
  const items = examItems(units.filter((u) => u.lang === 'zh' && u.level === 1), entries, zhWords)
  // Nghe đúng hết, Đọc đúng 3, Viết bỏ trống (hết giờ)
  const answers = items.map((it, i) => (it.section === 'listening' ? true : it.section === 'reading' ? i % 10 < 3 : undefined))
  const score = scoreExam(items, answers)
  expect(score.sections.listening).toEqual({ right: 10, total: 10 })
  expect(score.sections.reading.right).toBe(3)
  expect(score.sections.writing).toEqual({ right: 0, total: 10 })
  expect(score.right / score.total).toBeLessThan(EXAM_PASS)
  expect(weakest(score)).toBe('writing')
  const saved = parseRecord(examRecord('zh', 'HSK 1', score), 5)
  expect(saved).toEqual({ key: 'exam.zh.hsk1', result: { total: 43, at: 5, sections: { listening: 100, reading: 30, writing: 0 } } })
  expect(parseRecord('es.a1.hola', 1)).toBeUndefined()
})
