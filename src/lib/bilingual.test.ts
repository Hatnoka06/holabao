import { expect, test } from 'vitest'
import { bilingual } from './bilingual'

const text = { vi: 'xin chào', en: 'hello' }

test('ngôn ngữ app là English, bật mặc định: chỉ hiện tiếng Anh', () => {
  expect(bilingual('en', { vi: true, en: false }, text)).toBe('hello')
})

test('ngôn ngữ app là Tiếng Việt: chỉ hiện tiếng Việt', () => {
  expect(bilingual('vi', { vi: true, en: false }, text)).toBe('xin chào')
})

test('bật cả hai: ngôn ngữ app đứng trước', () => {
  expect(bilingual('en', { vi: true, en: true }, text)).toBe('hello · xin chào')
  expect(bilingual('vi', { vi: true, en: true }, text)).toBe('xin chào · hello')
})

test('ngôn ngữ app luôn được hiện, dù công tắc bị tắt', () => {
  expect(bilingual('en', { vi: false, en: false }, text)).toBe('hello')
  expect(bilingual('vi', { vi: false, en: true }, text)).toBe('xin chào')
})
