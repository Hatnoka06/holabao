import { expect, test } from 'vitest'
import type { EsWord } from '../content/schema'
import { genderInfo, pluralOf } from './gender'

const noun = (word: string, article: EsWord['article'], extra: Partial<EsWord> = {}) =>
  ({ id: 'x', conceptId: 'x', vi: 'x', en: 'x', pos: 'noun', level: 'A1', examples: [], needsReview: true, word, article, ...extra }) as EsWord

test('đuôi quen thuộc cho lý do đúng', () => {
  expect(genderInfo(noun('libro', 'el'))).toMatchObject({ gender: 'm', exception: false, plural: 'los libros' })
  expect(genderInfo(noun('canción', 'la', { gender: 'f' }))).toMatchObject({ gender: 'f', exception: false, plural: 'las canciones' })
  expect(genderInfo(noun('problema', 'el', { gender: 'm' }))?.reason.vi).toContain('-ma')
  expect(genderInfo(noun('cama', 'la'))).toMatchObject({ gender: 'f', exception: false })
})

test('ngoại lệ được chỉ ra', () => {
  expect(genderInfo(noun('mano', 'la', { gender: 'f' }))?.exception).toBe(true)
  expect(genderInfo(noun('día', 'el', { gender: 'm' }))?.exception).toBe(true)
})

test('el agua vẫn là giống cái', () => {
  const info = genderInfo(noun('agua', 'el', { gender: 'f' }))
  expect(info?.gender).toBe('f')
  expect(info?.plural).toBe('las aguas')
  expect(info?.extra?.vi).toContain('giống cái')
})

test('từ chỉ người: cặp -o/-a và từ dùng chung', () => {
  expect(genderInfo(noun('amigo', 'el', { otherForm: 'la amiga' }))?.extra?.vi).toContain('la amiga')
  expect(genderInfo(noun('estudiante', 'el', { gender: 'm', otherForm: 'la estudiante' }))?.extra?.vi).toContain('chỉ đổi mạo từ')
})

test('số nhiều', () => {
  expect(pluralOf('lápiz')).toBe('lápices')
  expect(pluralOf('autobús')).toBe('autobuses')
  expect(pluralOf('lunes')).toBe('lunes')
  expect(pluralOf('mes')).toBe('meses')
  expect(pluralOf('agujero negro')).toBe('agujeros negros')
  expect(pluralOf('hotel')).toBe('hoteles')
})

test('không phải danh từ thì không có giống', () => {
  expect(genderInfo({ ...noun('comer', undefined), pos: 'verb' })).toBeUndefined()
})
