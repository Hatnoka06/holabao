import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('Cách học: bước 1 đứng riêng có tranh, các bước sau là danh sách dọc (không lưới 6 ô bằng nhau)', () => {
  const s = readFileSync('src/pages/Intro.tsx', 'utf8')
  const how = s.slice(s.indexOf('function How('), s.indexOf('/** Ô âm thanh'))
  expect(how).toMatch(/<Scene name="read-together"/)
  expect(how).toMatch(/<ol start=\{2\}/)
  expect(how).not.toMatch(/grid-cols-2/)
})
