import { expect, test } from 'vitest'
import { distance, gradeTyped } from './feedback'

const clase = ['clase', 'la clase']

test('đúng', () => {
  expect(gradeTyped('es', 'La clase', clase, 'la').verdict).toBe('right')
  expect(gradeTyped('zh', 'ni3 hao3', ['nǐ hǎo']).verdict).toBe('right')
})

test('gần đúng: chỉ thiếu dấu', () => {
  const g = gradeTyped('es', 'esta', ['está'])
  expect(g.verdict).toBe('almost')
  expect(g.note?.vi).toContain('esta → está')
  expect(gradeTyped('es', 'ano', ['año']).note?.vi).toContain('ñ')
})

test('gần đúng: gõ nhầm một chữ', () => {
  expect(gradeTyped('es', 'la clsae', clase, 'la').verdict).toBe('wrong') // đảo hai chữ = 2 lỗi, từ ngắn
  expect(gradeTyped('es', 'estudiamte', ['estudiante']).verdict).toBe('almost')
})

test('sai mạo từ thì nói rõ giống', () => {
  const g = gradeTyped('es', 'el clase', clase, 'la')
  expect(g.verdict).toBe('wrong')
  expect(g.note?.vi).toContain('giống cái')
})

test('pinyin: thiếu thanh là gần đúng, sai thanh là sai', () => {
  expect(gradeTyped('zh', 'nihao', ['nǐ hǎo']).verdict).toBe('almost')
  const g = gradeTyped('zh', 'ni2 hao3', ['nǐ hǎo'])
  expect(g.verdict).toBe('wrong')
  expect(g.note?.vi).toContain('thanh')
})

test('sai hẳn', () => {
  expect(gradeTyped('es', 'perro', ['gato']).verdict).toBe('wrong')
  expect(distance('kitten', 'sitting')).toBe(3)
})
