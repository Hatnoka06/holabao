import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'

// SPEC mục 6: vùng chạm tối thiểu 44x44px. min-h-9 (36px) và min-h-10 (40px) thấp hơn mức này.
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return walk(path)
    return path.endsWith('.tsx') && !path.endsWith('.test.tsx') ? [path] : []
  })

test('không có lớp chiều cao tối thiểu dưới 44px', () => {
  const offenders = walk('src').flatMap((file) =>
    readFileSync(file, 'utf8').split('\n').filter((l) => /\bmin-h-(9|10)\b/.test(l)).map((l) => `${file}: ${l.trim().slice(0, 90)}`),
  )
  expect(offenders).toEqual([])
})

test('link chữ gạch chân đứng riêng một dòng có vùng chạm 44px', () => {
  for (const file of ['src/pages/skills/Grammar.tsx', 'src/pages/Handbook.tsx']) {
    const lines = readFileSync(file, 'utf8').split('\n').filter((l) => l.includes('self-center') && l.includes('underline') && l.includes('<Link'))
    expect(lines.length).toBeGreaterThan(0)
    for (const l of lines) expect(l).toMatch(/\bmin-h-11\b/)
  }
})
