import { expect, test } from 'vitest'
import { doneScene } from './coupleScript'
import { resultView } from './result'
import { dictionaries as dict } from '../i18n'

test('dưới 50%: động viên, gợi ý ôn từ sai', () => {
  expect(resultView(4, 10)).toEqual({ tier: 'low', title: 'resultLow', note: 'resultLowNote', mistakes: true, stage: 'auto' })
})
test('50–79%: khen vừa, không ăn mừng', () => {
  expect(resultView(5, 10)).toMatchObject({ tier: 'mid', title: 'resultMid', mistakes: true, stage: 'auto' })
  expect(resultView(79, 100).tier).toBe('mid')
})
test('từ 80%: ăn mừng; đúng hết thì không gợi ý ôn từ sai', () => {
  expect(resultView(8, 10)).toMatchObject({ tier: 'high', title: 'resultHigh', stage: 'party' })
  expect(resultView(10, 10).mistakes).toBe(false)
})
test('bài kiểm tra giữ tiêu đề đạt / chưa đạt', () => {
  expect(resultView(9, 10, 0.8).title).toBe('testPassed')
  expect(resultView(4, 10, 0.8)).toMatchObject({ title: 'testFailed', tier: 'low', mistakes: true })
})
test('không có câu nào (bài đọc lý thuyết): coi như xong, không gợi ý ôn', () => {
  expect(resultView(0, 0)).toMatchObject({ tier: 'high', mistakes: false })
})
test('cảnh Bao & Churro khác nhau theo mức', () => {
  const say = (r: number) => JSON.stringify(doneScene(r))
  expect(say(0.3)).not.toBe(say(0.6))
  expect(say(0.6)).not.toBe(say(0.85))
})
test('chuỗi có đủ tiếng Việt và tiếng Anh', () => {
  for (const k of ['resultLow', 'resultLowNote', 'resultMid', 'resultMidNote', 'resultHigh', 'resultHighNote', 'reviewMistakes'] as const)
    for (const lang of ['vi', 'en'] as const) expect(dict[lang][k], `${lang}.${k}`).toBeTruthy()
})
