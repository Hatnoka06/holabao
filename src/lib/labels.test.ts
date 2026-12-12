import { expect, test } from 'vitest'
import { formulaFor, hasVietnamese, headLabel, localizeFormula, mistakeLine, pickSlash, tableRows } from './labels'

test('tiêu đề "vi / en" hiện theo ngôn ngữ app', () => {
  expect(pickSlash('Ngôi / Person', 'en')).toBe('Person')
  expect(pickSlash('Ngôi / Person', 'vi')).toBe('Ngôi')
  expect(pickSlash('ser', 'en')).toBe('ser')
})

test('công thức tiếng Anh dịch thuật ngữ tiếng Việt, giữ chữ Hán', () => {
  expect(localizeFormula('Chủ ngữ + 是 + Danh từ', 'en')).toBe('Subject + 是 + Noun')
  expect(localizeFormula('Chủ ngữ + thời gian + 打算 / 要 + động từ', 'en')).toBe('Subject + time + 打算 / 要 + verb')
})

test('tiếng Việt giữ nguyên công thức', () => {
  expect(localizeFormula('Chủ ngữ + 是 + Danh từ', 'vi')).toBe('Chủ ngữ + 是 + Danh từ')
})

test('không dịch được trọn câu thì giữ nguyên tiếng Việt, không trộn hai thứ tiếng', () => {
  expect(localizeFormula('Danh từ kết thúc bằng -o', 'en')).toBe('Danh từ kết thúc bằng -o')
  expect(localizeFormula('ser + quốc tịch: español', 'en')).toBe('ser + quốc tịch: español')
  expect(pickSlash('Danh từ kết thúc bằng', 'en')).toBe('Danh từ kết thúc bằng')
})

test('nhận ra chữ tiếng Việt, không nhầm pinyin hay tiếng Tây Ban Nha', () => {
  expect(hasVietnamese('quốc tịch')).toBe(true)
  expect(hasVietnamese('đi')).toBe(true)
  expect(hasVietnamese('nǐ hǎo, mà, lǜ')).toBe(false)
  expect(hasVietnamese('español, mañana, ¿qué?')).toBe(false)
})

test('công thức: giao diện tiếng Anh dùng patternEn nếu có, không thì tự dịch', () => {
  expect(formulaFor({ pattern: 'ser + quốc tịch', patternEn: 'ser + nationality' }, 'en')).toBe('ser + nationality')
  expect(formulaFor({ pattern: 'ser + quốc tịch', patternEn: 'ser + nationality' }, 'vi')).toBe('ser + quốc tịch')
  expect(formulaFor({ pattern: 'Chủ ngữ + 是 + Danh từ' }, 'en')).toBe('Subject + 是 + Noun')
})

test('tiêu đề bảng: giao diện tiếng Anh dùng headEn nếu có', () => {
  const table = { head: ['Danh từ kết thúc bằng', 'Ví dụ'], headEn: ['Noun ending', 'Example'] }
  expect(headLabel(table, 0, 'en')).toBe('Noun ending')
  expect(headLabel(table, 1, 'vi')).toBe('Ví dụ')
  expect(headLabel({ head: ['Ngôi / Person'] }, 0, 'en')).toBe('Person')
})

test('ô bảng và câu lỗi hay gặp: giao diện tiếng Anh dùng rowsEn, rightEn nếu có', () => {
  const table = { head: ['Từ', 'Nghĩa'], rows: [['siempre', 'luôn luôn']], rowsEn: [['siempre', 'always']] }
  expect(tableRows(table, 'en')).toEqual([['siempre', 'always']])
  expect(tableRows(table, 'vi')).toEqual([['siempre', 'luôn luôn']])
  expect(tableRows({ head: ['a', 'b'], rows: [['x', 'y']] }, 'en')).toEqual([['x', 'y']])
  const m = { wrong: 'la agua', right: 'el agua (nhưng: las aguas)', rightEn: 'el agua (but: las aguas)' }
  expect(mistakeLine(m, 'right', 'en')).toBe('el agua (but: las aguas)')
  expect(mistakeLine(m, 'right', 'vi')).toBe('el agua (nhưng: las aguas)')
  expect(mistakeLine(m, 'wrong', 'en')).toBe('la agua')
})
