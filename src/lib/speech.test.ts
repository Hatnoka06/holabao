// @vitest-environment node
import { expect, test } from 'vitest'
import { compareSpeech, speakingLines, units } from './speech'

test('cắt câu: tiếng TBN theo từ, tiếng Trung theo chữ, bỏ dấu câu', () => {
  expect(units('es', '¿Cómo te llamas?')).toEqual(['Cómo', 'te', 'llamas'])
  expect(units('zh', '你好，我是学生。')).toEqual(['你', '好', '我', '是', '学', '生'])
})

test('nói đúng hết được 100, không phân biệt hoa thường và dấu', () => {
  expect(compareSpeech('es', '¿Cómo te llamas?', 'como te llamas').score).toBe(100)
  expect(compareSpeech('zh', '你好，我是学生。', '你好我是学生').score).toBe(100)
})

test('chỉ ra phần nói thiếu hoặc sai', () => {
  const check = compareSpeech('es', 'Yo tengo dos hermanos', 'yo tengo tres hermanos')
  expect(check.parts.map((p) => p.ok)).toEqual([true, true, false, true])
  expect(check.score).toBe(75)
  const zh = compareSpeech('zh', '我喜欢喝茶', '我喝茶')
  expect(zh.parts.filter((p) => !p.ok).map((p) => p.text)).toEqual(['喜', '欢'])
})

test('không nghe được gì thì 0 điểm, nói thừa nhiều bị trừ', () => {
  expect(compareSpeech('es', 'Hola amigo', '').score).toBe(0)
  expect(compareSpeech('es', 'Hola amigo mío', 'hola amigo mío y otras cosas muy largas').score).toBeLessThan(100)
})

test('chọn câu vừa sức để nhại, bỏ câu trùng và câu quá ngắn', () => {
  const lines = [{ text: 'Hola.' }, { text: 'Me llamo Ana.' }, { text: 'Me llamo Ana.' }, { text: 'Vivo en Madrid con mi familia.' }]
  expect(speakingLines('es', lines).map((l) => l.text)).toEqual(['Me llamo Ana.', 'Vivo en Madrid con mi familia.'])
})
