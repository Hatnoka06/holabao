// @vitest-environment node
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
const block = (selector: string) => css.split(`\n${selector} {`)[1].split('}')[0]
const color = (body: string, name: string) => body.match(new RegExp(`--${name}: (#[0-9a-f]{6})`))![1]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

test.each([':root', ':root.dark'])('chữ và màu thanh điệu đạt WCAG AA trong %s', (selector) => {
  const body = block(selector)
  for (const name of ['text', 'tone1', 'tone2', 'tone3', 'tone4', 'tone0']) {
    for (const surface of ['bg', 'card']) {
      expect(ratio(color(body, name), color(body, surface)), `${name}/${surface}`).toBeGreaterThanOrEqual(4.5)
    }
  }
})
