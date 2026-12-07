import { expect, test } from 'vitest'
import { hanziPinyin } from './hanziPinyin'

test('tra pinyin theo từ trong từ điển, cả câu ngắn', () => {
  expect(hanziPinyin('你好')?.pinyin).toBe('nǐ hǎo')
  expect(hanziPinyin('你好')?.level).toBe(1)
  expect(hanziPinyin('我是学生。')?.pinyin).toBe('wǒ shì xuéshēng')
  expect(hanziPinyin('hola')).toBeNull()
})
