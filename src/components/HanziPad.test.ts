import { expect, test } from 'vitest'
import { color } from './HanziPad'

test('màu đưa cho Hanzi Writer luôn là rgba (nó không hiểu color-mix, var)', () => {
  const box = document.createElement('div')
  box.style.setProperty('--c-text', '#4A3630')
  document.body.append(box)
  expect(color('--c-text', box, 0.18)).toBe('rgba(74, 54, 48, 0.18)')
  expect(color('--khong-co', box)).toBe('rgba(128, 128, 128, 1)')
})
