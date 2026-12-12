import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'

// D1 (chủ dự án): chữ thân 16px theo SPEC mục 6. Đoạn văn <p> không dùng text-sm.
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return walk(path)
    return path.endsWith('.tsx') && !path.endsWith('.test.tsx') ? [path] : []
  })

test('đoạn văn <p> không dùng text-sm (chữ thân 16px)', () => {
  const offenders = walk('src').flatMap((file) =>
    readFileSync(file, 'utf8')
      .split('\n')
      .filter((line) => /<p[\s>]/.test(line) && /\btext-sm\b/.test(line))
      .map((line) => `${file}: ${line.trim().slice(0, 100)}`),
  )
  expect(offenders).toEqual([])
})
