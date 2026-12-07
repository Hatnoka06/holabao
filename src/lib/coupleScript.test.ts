import { expect, test } from 'vitest'
import { answerScene, doneScene, wordScene } from './coupleScript'

const said = (beats: ReturnType<typeof wordScene>) => JSON.stringify(beats)

test('nhận hành động theo nghĩa, cả chữ có dấu, không khớp nửa từ', () => {
  expect(said(wordScene({ vi: 'ăn', display: 'comer' }))).toContain('"eat"')
  expect(said(wordScene({ vi: 'uống nước', display: '喝' }))).toContain('Ực ực')
  expect(said(wordScene({ vi: 'yêu, thương', display: '爱' }))).toContain('"hug"')
  expect(said(wordScene({ vi: 'hát', display: 'cantar' }))).toContain('"sing"')
  expect(said(wordScene({ vi: 'cảm ơn', display: 'gracias' }))).toContain('"bow"')
  expect(wordScene({ vi: 'khăn', display: 'toalla' })).toBeNull()
  expect(wordScene({ vi: 'màu xanh', display: '蓝' })).toBeNull()
})

test('câu thoại có chính từ đang học', () => {
  expect(said(wordScene({ vi: 'ngủ', display: '睡觉' }))).toContain('睡觉')
})

test('đúng liên tiếp thì khen to dần, sai nhiều thì ôm dỗ', () => {
  doneScene(1)
  const plain = { vi: 'màu xanh', display: 'azul' }
  expect(said(answerScene(true, plain))).toContain('"hop"')
  answerScene(true, plain)
  expect(said(answerScene(true, plain))).toContain('Không tệ')
  answerScene(true, plain)
  expect(said(answerScene(true, plain))).toContain('Increíble')
  expect(said(answerScene(false))).toContain('Sai rồi')
  expect(said(answerScene(false))).toContain('Không sao đâu')
  expect(said(answerScene(false))).toContain('"hug"')
  expect(said(doneScene(0.4, false))).toContain('làm lại')
})
