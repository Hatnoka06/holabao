// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { formulaFor, hasVietnamese, headLabel, mistakeLine, tableRows } from '../lib/labels'

type Table = { head: string[]; headEn?: string[]; rows: string[][]; rowsEn?: string[][] }
type Mistake = { wrong: string; right: string; wrongEn?: string; rightEn?: string }
type Point = { id: string; pattern: string; patternEn?: string; sections?: { table?: Table }[]; mistakes?: Mistake[] }

const points: Point[] = ['es', 'zh'].flatMap((lang) =>
  readdirSync(join('content', lang)).flatMap((level) =>
    readdirSync(join('content', lang, level)).filter((f) => f.endsWith('.json')).flatMap(
      (f) => (JSON.parse(readFileSync(join('content', lang, level, f), 'utf8')).grammar ?? []) as Point[],
    ),
  ),
)

test('giao diện tiếng Anh: mọi công thức ngữ pháp đều không còn tiếng Việt', () => {
  expect(points.length).toBeGreaterThan(600)
  expect(points.filter((p) => hasVietnamese(formulaFor(p, 'en'))).map((p) => p.id)).toEqual([])
})

test('giao diện tiếng Anh: mọi tiêu đề bảng ngữ pháp đều không còn tiếng Việt', () => {
  const left = points.flatMap((p) => (p.sections ?? []).flatMap((s) =>
    s.table ? s.table.head.map((_, i) => headLabel(s.table!, i, 'en')).filter(hasVietnamese).map((h) => `${p.id}: ${h}`) : []))
  expect(left).toEqual([])
})

test('giao diện tiếng Anh: mọi ô trong bảng ngữ pháp đều không còn tiếng Việt', () => {
  const left = points.flatMap((p) => (p.sections ?? []).flatMap((s) =>
    s.table ? tableRows(s.table, 'en').flat().filter(hasVietnamese).map((c) => `${p.id}: ${c}`) : []))
  expect(left).toEqual([])
})

test('giao diện tiếng Anh: câu sai, câu đúng trong "Lỗi hay gặp" không còn tiếng Việt', () => {
  const left = points.flatMap((p) => (p.mistakes ?? []).flatMap((m) =>
    (['wrong', 'right'] as const).map((k) => mistakeLine(m, k, 'en')).filter(hasVietnamese).map((l) => `${p.id}: ${l}`)))
  expect(left).toEqual([])
})
