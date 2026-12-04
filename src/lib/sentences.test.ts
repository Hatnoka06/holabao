// @vitest-environment node
import { expect, test } from 'vitest'
import { sameSentence, tokens } from './sentences'

test('ZH cắt theo từ đã học, bỏ dấu câu', () => {
  const words = new Set(['学生', '中国', '人'])
  expect(tokens('zh', '他是中国人吗？', words)).toEqual(['他', '是', '中国', '人', '吗'])
})
test('ES cắt theo khoảng trắng, bỏ dấu câu', () => {
  expect(tokens('es', '¿Cómo te llamas?')).toEqual(['Cómo', 'te', 'llamas'])
})
test('so đáp án: đúng thứ tự mới được, không tính dấu câu và hoa thường', () => {
  expect(sameSentence('es', ['soy', 'estudiante'], 'Soy estudiante.')).toBe(true)
  expect(sameSentence('es', ['estudiante', 'soy'], 'Soy estudiante.')).toBe(false)
  expect(sameSentence('zh', ['我', '是', '学生'], '我是学生。')).toBe(true)
})
