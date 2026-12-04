// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { tokensCss } from './tokens'

const file = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

test('src/tokens.css khớp brand/tokens.json', () => {
  expect(file('src/tokens.css')).toBe(tokensCss())
})

test('public/brand giống hệt brand', () => {
  for (const name of readdirSync(new URL('../brand', import.meta.url), { recursive: true, encoding: 'utf8' })) {
    if (/\.(svg|json|md)$/.test(name)) expect(file(`public/brand/${name}`), name).toBe(file(`brand/${name}`))
  }
})

test('không viết mã màu ngoài tokens', () => {
  for (const name of readdirSync(new URL('../src', import.meta.url), { recursive: true, encoding: 'utf8' })) {
    if (!/\.(tsx?|css)$/.test(name) || name === 'tokens.css' || name.includes('.test.')) continue
    expect(file(`src/${name}`), name).not.toMatch(/#[0-9a-fA-F]{6}\b/)
  }
})
