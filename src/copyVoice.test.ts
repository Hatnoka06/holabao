import { expect, test } from 'vitest'
import { dictionaries } from './i18n'

// Dấu chấm than chỉ dành cho khoảnh khắc khen khi làm bài; khung app (lời chào, nhắc, trạng thái trống) nói bình thường
const CHEER = new Set(['correct', 'almost', 'lessonDone', 'writePerfect', 'testPassed', 'speechGood'])

test('chuỗi giao diện không lạm dụng dấu chấm than', () => {
  for (const lang of ['vi', 'en'] as const)
    for (const [k, v] of Object.entries(dictionaries[lang]))
      if (!CHEER.has(k)) expect(v, `${lang}.${k}`).not.toMatch(/(?<![¡¿])!(\s|$)/)
})

test('không câu sáo kiểu "hành trình", "unlock your potential"', () => {
  const all = Object.values(dictionaries.vi).join('\n') + Object.values(dictionaries.en).join('\n')
  expect(all).not.toMatch(/hành trình|tiềm năng|journey|potential|seamless|supercharge|level up/i)
})
