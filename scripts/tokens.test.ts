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

test('bóng thẻ và bóng nhấn có bản sáng, tối và dùng được trong Tailwind (shadow-card, shadow-press)', () => {
  const css = tokensCss()
  for (const name of ['card', 'press']) {
    expect(css).toMatch(new RegExp(`:root \\{[^}]*--sh-${name}:`))
    expect(css).toMatch(new RegExp(`:root\\.dark \\{[^}]*--sh-${name}:`))
    expect(css).toContain(`--shadow-${name}: var(--sh-${name});`)
  }
})

test('chuyển động giao diện dưới 400ms (rise, pop, page-in)', () => {
  const css = file('src/index.css')
  for (const [name, kf] of [['rise', 'rise'], ['pop', 'pop'], ['page-in', 'page-in'], ['verdict', 'verdict-in']]) {
    const m = css.match(new RegExp(`\\.${name} \\{\\s*animation: ${kf} ([\\d.]+)s`))
    expect(m, name).not.toBeNull()
    expect(Number(m![1]), name).toBeLessThan(0.4)
  }
})
