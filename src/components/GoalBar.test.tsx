import { readFileSync } from 'node:fs'
import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import GoalBar from './GoalBar'

afterEach(cleanup)

const fill = () => document.querySelector<HTMLElement>('[role="progressbar"] > span')!

test('phần màu trượt đúng vị trí và cập nhật khi tiến độ tăng', () => {
  const view = render(<GoalBar label="x" now={5} max={20} percent={25} />)
  expect(fill().style.transform).toBe('translateX(-75%)')
  view.rerender(<GoalBar label="x" now={10} max={20} percent={50} />)
  expect(fill().style.transform).toBe('translateX(-50%)')
})

test('chuyển động bằng transform (không animate width), tắt khi người dùng bật giảm chuyển động', () => {
  render(<GoalBar label="x" now={5} max={20} percent={25} />)
  expect(fill().className).toMatch(/\bbar-fill\b/)
  const css = readFileSync('src/index.css', 'utf8')
  expect(css).toMatch(/\.bar-fill \{[^}]*transition: transform 0\.[0-6]s/)
  expect(css).not.toMatch(/transition:[^;]*\bwidth\b/)
  expect(css).toMatch(/prefers-reduced-motion: reduce/)
})

test('Hôm nay không còn tải GSAP', () => {
  for (const file of ['src/components/GoalBar.tsx', 'src/pages/Today.tsx']) expect(readFileSync(file, 'utf8')).not.toMatch(/gsap|lib\/motion/)
})
