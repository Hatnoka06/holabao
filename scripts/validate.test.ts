// @vitest-environment node
import { expect, test } from 'vitest'
import { validate, type SourceFile } from './validate'

const example = { text: '你好！', pinyin: 'nǐ hǎo', vi: 'Xin chào!', en: 'Hello!' }
const zhWord = {
  id: 'zh.hsk1.nihao', conceptId: 'hello', hanzi: '你好', pinyin: 'nǐ hǎo', hanViet: 'nhĩ hảo',
  vi: 'xin chào', en: 'hello', pos: 'phrase', level: 1, examples: [example], needsReview: true,
}
const esWord = {
  id: 'es.a1.casa', conceptId: 'house', word: 'casa', article: 'la', vi: 'nhà', en: 'house', pos: 'noun', level: 'A1',
  examples: [{ text: 'La casa es grande.', vi: 'Ngôi nhà to.', en: 'The house is big.' }], needsReview: true,
}
const concepts: SourceFile = {
  path: 'content/concepts/a.json',
  data: [{ id: 'hello', vi: 'chào', en: 'hello' }, { id: 'house', vi: 'nhà', en: 'house' }],
}
const unit = (lang: 'es' | 'zh', words: unknown[], n = 1): SourceFile => ({
  path: `content/${lang}/x/unit-0${n}.json`,
  data: { id: `${lang}.u${n}`, lang, level: lang === 'zh' ? 1 : 'A1', unit: n, title: { vi: 'A', en: 'A' }, words },
})
const errors = (...files: SourceFile[]) => validate([concepts, ...files]).errors.join('\n')

test('nội dung đúng thì không có lỗi', () => {
  expect(validate([concepts, unit('zh', [zhWord]), unit('es', [esWord])])).toEqual({ errors: [], warnings: [] })
})
test('thiếu trường bắt buộc', () => {
  const { hanViet: _, ...broken } = zhWord
  expect(errors(unit('zh', [broken]))).toContain('hanViet')
})
test('trùng ID', () => {
  expect(errors(unit('es', [esWord, esWord]))).toContain('trùng ID es.a1.casa')
})
test('conceptId không tồn tại', () => {
  expect(errors(unit('es', [{ ...esWord, conceptId: 'nope' }]))).toContain('conceptId "nope"')
})
test('danh từ thiếu mạo từ, mạo từ sai giống', () => {
  const { article: _, ...noArticle } = esWord
  expect(errors(unit('es', [noArticle]))).toContain('mạo từ')
  expect(errors(unit('es', [{ ...esWord, article: 'el' }]))).toContain('mạo từ')
})
test('động từ thiếu bảng chia', () => {
  expect(errors(unit('es', [{ ...esWord, pos: 'verb', article: undefined }]))).toContain('bảng chia')
})
test('pinyin dùng số là lỗi, lệch chữ Hán là cảnh báo', () => {
  expect(errors(unit('zh', [{ ...zhWord, pinyin: 'ni3 hao3' }]))).toContain('dấu thanh')
  expect(validate([concepts, unit('zh', [{ ...zhWord, pinyin: 'nǐ hào' }])]).warnings.join()).toContain('lệch')
})
test('câu ví dụ ZH chỉ được dùng tối đa 1 từ ngoài cấp, có chú thích', () => {
  const withText = (text: string, newWord?: string) => unit('zh', [{ ...zhWord, examples: [{ ...example, text, newWord }] }])
  expect(errors(withText('你好吗'))).toContain('ngoài cấp')
  expect(errors(withText('你好吗', '吗'))).toBe('')
})

test('ngữ pháp: chữ ngoài cấp, thiếu pinyin, đáp án sai đều bị báo', () => {
  const point = (exercise: object, examples: object[] = [example]) => ({
    id: 'zh.hsk1.g.x', title: { vi: 'A', en: 'A' }, pattern: 'A', explain: { vi: 'A', en: 'A' }, examples, exercises: [exercise], needsReview: true,
  })
  const withGrammar = (g: object) => ({ ...unit('zh', [zhWord]), data: { ...(unit('zh', [zhWord]).data as object), grammar: [g] } })
  const order = { type: 'order', text: '你好！', vi: 'a', en: 'a' }
  expect(errors(withGrammar(point(order)))).toBe('')
  expect(errors(withGrammar(point({ ...order, text: '你好吗' })))).toContain('ngoài cấp')
  expect(errors(withGrammar(point(order, [{ text: '你好', vi: 'a', en: 'a' }])))).toContain('thiếu pinyin')
  expect(errors(withGrammar(point({ type: 'cloze', before: '', after: '', answer: '好', options: ['你', '你好'], vi: 'a', en: 'a' })))).toContain('đáp án')
})

// Bản tiếng Anh của công thức và tiêu đề bảng (OPEN_QUESTIONS 26)
const point = (extra: object) => ({
  id: 'es.a1.g.x', title: { vi: 'A', en: 'A' }, pattern: 'ser + quốc tịch', explain: { vi: 'a', en: 'a' },
  examples: [{ text: 'Soy de Vietnam.', vi: 'Tôi đến từ Việt Nam.', en: 'I am from Vietnam.' }],
  exercises: [{ type: 'order', text: 'Soy de Vietnam.', vi: 'Tôi đến từ Việt Nam.', en: 'I am from Vietnam.' }],
  needsReview: true, ...extra,
})
const withGrammar = (g: object): SourceFile => {
  const file = unit('es', [esWord])
  return { ...file, data: { ...(file.data as object), grammar: [g] } }
}
test('patternEn và headEn hợp lệ thì không lỗi', () => {
  const ok = point({ patternEn: 'ser + nationality', sections: [{ heading: { vi: 'a', en: 'a' }, body: { vi: 'a', en: 'a' }, table: { head: ['Ngôi', 'ser'], headEn: ['Person', 'ser'], rows: [['yo', 'soy']] } }] })
  expect(errors(withGrammar(ok))).toBe('')
})
test('headEn phải có cùng số cột với head', () => {
  const bad = point({ sections: [{ heading: { vi: 'a', en: 'a' }, body: { vi: 'a', en: 'a' }, table: { head: ['Ngôi', 'ser'], headEn: ['Person'], rows: [['yo', 'soy']] } }] })
  expect(errors(withGrammar(bad))).toContain('headEn')
})
test('patternEn không được còn chữ tiếng Việt', () => {
  expect(errors(withGrammar(point({ patternEn: 'ser + quốc tịch' })))).toContain('patternEn')
})
test('headEn cho phép ô tiêu đề góc để trống giống head', () => {
  const ok = point({ sections: [{ heading: { vi: 'a', en: 'a' }, body: { vi: 'a', en: 'a' }, table: { head: ['', 'hay'], headEn: ['', 'hay'], rows: [['Đi với', 'un']] } }] })
  expect(errors(withGrammar(ok))).toBe('')
})
test('rowsEn phải cùng số hàng, số cột với rows và không còn tiếng Việt', () => {
  const sec = (table: object) => point({ sections: [{ heading: { vi: 'a', en: 'a' }, body: { vi: 'a', en: 'a' }, table }] })
  expect(errors(withGrammar(sec({ head: ['Từ', 'Nghĩa'], rows: [['siempre', 'luôn']], rowsEn: [['siempre', 'always']] })))).toBe('')
  expect(errors(withGrammar(sec({ head: ['Từ', 'Nghĩa'], rows: [['siempre', 'luôn']], rowsEn: [['siempre']] })))).toContain('rowsEn')
  expect(errors(withGrammar(sec({ head: ['Từ', 'Nghĩa'], rows: [['siempre', 'luôn']], rowsEn: [['siempre', 'mỗi ngày']] })))).toContain('tiếng Việt')
})
test('rightEn, wrongEn của lỗi hay gặp không còn tiếng Việt', () => {
  const m = (extra: object) => point({ mistakes: [{ wrong: 'la agua', right: 'el agua', why: { vi: 'a', en: 'a' }, ...extra }] })
  expect(errors(withGrammar(m({ rightEn: 'el agua (but: las aguas)' })))).toBe('')
  expect(errors(withGrammar(m({ rightEn: 'el agua (nhưng)' })))).toContain('rightEn')
})
