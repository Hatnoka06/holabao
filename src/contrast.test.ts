// @vitest-environment node
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const { color } = JSON.parse(readFileSync(new URL('../brand/tokens.json', import.meta.url), 'utf8'))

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

test.each(['light', 'dark'])('chữ đạt WCAG AA trên nền và thẻ (%s)', (mode) => {
  for (const text of ['text', 'textMuted'])
    for (const surface of ['bg', 'surface'])
      expect(ratio(color[text][mode], color[surface][mode]), `${text}/${surface}`).toBeGreaterThanOrEqual(4.5)
})

// Chữ thanh điệu nằm trên nền, trên thẻ và (bản sáng) trên mục đang chọn màu hồng
test.each(['light', 'dark'])('màu thanh điệu đạt WCAG AA (%s)', (mode) => {
  const surfaces = [color.bg[mode], color.surface[mode], ...(mode === 'light' ? [color.tint.pink] : [])]
  for (const [tone, value] of Object.entries<string>(color.tone[mode]))
    for (const surface of surfaces) expect(ratio(value, surface), `thanh ${tone} trên ${surface}`).toBeGreaterThanOrEqual(4.5)
})

test('chữ trên nút màu đạt WCAG AA', () => {
  // Cặp chữ/nền dùng trong index.css
  expect(ratio(color.text.light, color.primary)).toBeGreaterThanOrEqual(4.5)
  expect(ratio(color.text.light, color.spanish)).toBeGreaterThanOrEqual(4.5)
  expect(ratio(color.bg.dark, color.chinese)).toBeGreaterThanOrEqual(4.5)
  expect(ratio(color.text.light, color.tint.pink)).toBeGreaterThanOrEqual(4.5)
})
