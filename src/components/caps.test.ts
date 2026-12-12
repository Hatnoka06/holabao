import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// Nhãn không viết hoa kiểu CSS và không giãn chữ (BRAND/Hallmark: câu thường, không tracking)
const FILES = ['src/components/GrammarDoc.tsx', 'src/components/WordCard.tsx']

test.each(FILES)('%s không có uppercase hay tracking-wide', (file) => {
  const src = readFileSync(file, 'utf8')
  expect(src).not.toMatch(/\buppercase\b/)
  expect(src).not.toMatch(/tracking-(wide|widest)/)
})

test('Card có bóng mềm (chiều sâu)', async () => {
  const { readFileSync } = await import('node:fs')
  expect(readFileSync('src/components/Page.tsx', 'utf8')).toMatch(/export function Card[\s\S]*?shadow-card/)
})

test('nút nổi khối: bóng nhấn, lún xuống khi bấm, chuyển động dưới 400ms', async () => {
  const { press, outline, primary } = await import('./button')
  expect(press).toMatch(/shadow-press/)
  expect(press).toMatch(/active:translate-y-/)
  expect(press).toMatch(/duration-(75|100|150|200)\b/)
  expect(outline).toContain(press)
  expect(primary).toMatch(/active:translate-y-/)
  const { readFileSync } = await import('node:fs')
  expect(readFileSync('src/components/Options.tsx', 'utf8')).toMatch(/\$\{press\}/)
})
