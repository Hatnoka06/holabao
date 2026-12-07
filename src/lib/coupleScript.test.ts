import { expect, test } from 'vitest'
import { answerScene, doneScene, groupScene, wordScene } from './coupleScript'

const said = (beats: unknown) => JSON.stringify(beats)

test('nhận nhóm nghĩa, cả chữ có dấu, không khớp nửa từ', () => {
  expect(said(wordScene({ vi: 'ăn', display: 'comer' }))).toContain('"eat"')
  expect(said(wordScene({ vi: 'uống nước', display: '喝' }))).toContain('Ực ực')
  expect(said(wordScene({ vi: 'yêu, thương', display: '爱' }))).toContain('"hug"')
  expect(said(wordScene({ vi: 'hát', display: 'cantar' }))).toContain('"sing"')
  expect(said(wordScene({ vi: 'cảm ơn', display: 'gracias' }))).toContain('"bow"')
  expect(said(wordScene({ vi: 'khăn', display: 'toalla' }))).not.toContain('"eat"')
  expect(said(wordScene({ vi: 'con mèo', display: '猫' }))).toContain('nuôi')
  expect(said(wordScene({ vi: 'màu đỏ', display: 'rojo' }))).toContain('"bloom"')
  expect(said(wordScene({ vi: 'mưa', display: '下雨' }))).toContain('"rain"')
  expect(said(wordScene({ vi: 'tuyết', display: 'nieve' }))).toContain('"snow"')
  expect(said(wordScene({ vi: 'máy bay', display: '飞机' }))).toContain('"fly"')
  expect(said(wordScene({ vi: 'bơi', display: 'nadar' }))).toContain('"swim"')
  expect(said(wordScene({ vi: 'xe buýt', display: 'autobús' }))).toContain('"fast":true')
  expect(groupScene({ vi: 'vấn đề', display: '问题' })).toBeNull()
})

test('số đếm: nhảy đúng số lần, "ba" là bố thì không đếm', () => {
  const three = wordScene({ vi: 'ba', display: '三', pos: 'number' })
  expect(said(three).split('"hop"').length - 1).toBe(3)
  expect(said(wordScene({ vi: 'ba', display: 'papá', pos: 'noun' }))).not.toContain('"hai"')
})

test('từ nào cũng có cảnh: không thuộc nhóm thì diễn theo loại từ, có chính từ đó', () => {
  expect(said(wordScene({ vi: 'vấn đề', display: '问题', pos: 'noun' }))).toContain('Cái này là 问题')
  expect(said(wordScene({ vi: 'quyết định', display: 'decidir', pos: 'verb' }))).toContain('¡Vamos! decidir')
  expect(said(wordScene({ vi: 'nghiêm túc', display: 'serio', pos: 'adjective' }))).toContain('serio')
  expect(said(wordScene({ vi: 'ngủ', display: '睡觉' }))).toContain('睡觉')
})

test('đúng liên tiếp thì khen to dần, sai nhiều thì ôm dỗ', () => {
  doneScene(1)
  const plain = { vi: 'vấn đề', display: 'problema' }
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
