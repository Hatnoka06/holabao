import { readFileSync } from 'node:fs'
import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import GoalBar from './GoalBar'

afterEach(cleanup)

const fill = () => document.querySelector<HTMLElement>('[role="progressbar"] > span')!

test('hiện đúng độ rộng và cập nhật khi tiến độ tăng', () => {
  const view = render(<GoalBar label="x" now={5} max={20} percent={25} />)
  expect(fill().style.width).toBe('25%')
  view.rerender(<GoalBar label="x" now={10} max={20} percent={50} />)
  expect(fill().style.width).toBe('50%')
})

test('chuyển động bằng CSS (dưới 300ms), tắt khi người dùng bật giảm chuyển động', () => {
  render(<GoalBar label="x" now={5} max={20} percent={25} />)
  expect(fill().className).toMatch(/\btransition-\[width\]/)
  expect(fill().className).toMatch(/\bduration-(150|200|250)\b/)
  expect(fill().className).toMatch(/\bmotion-reduce:transition-none\b/)
})

test('Hôm nay không còn tải GSAP', () => {
  for (const file of ['src/components/GoalBar.tsx', 'src/pages/Today.tsx']) expect(readFileSync(file, 'utf8')).not.toMatch(/gsap|lib\/motion/)
})
