import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// Nhãn không viết hoa kiểu CSS và không giãn chữ (BRAND/Hallmark: câu thường, không tracking)
const FILES = ['src/components/GrammarDoc.tsx', 'src/components/WordCard.tsx']

test.each(FILES)('%s không có uppercase hay tracking-wide', (file) => {
  const src = readFileSync(file, 'utf8')
  expect(src).not.toMatch(/\buppercase\b/)
  expect(src).not.toMatch(/tracking-(wide|widest)/)
})
