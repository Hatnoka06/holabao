import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Ghi lại độ rộng của thanh ngay lúc GSAP được gọi: phải là độ rộng cũ thì mới có chuyển động
const calls: { from: string; to: string }[] = []
vi.mock('gsap', () => ({ gsap: { to: (el: HTMLElement, vars: { width: string }) => calls.push({ from: el.style.width, to: vars.width }) } }))

import GoalBar from './GoalBar'

beforeEach(() => {
  calls.length = 0
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const fill = () => document.querySelector<HTMLElement>('[role="progressbar"] > span')!

test('lần đầu hiện đúng độ rộng, không chạy hiệu ứng', () => {
  render(<GoalBar label="x" now={5} max={20} percent={25} />)
  expect(fill().style.width).toBe('25%')
  expect(calls).toEqual([])
})

test('tiến độ tăng thì thanh chạy từ độ rộng cũ tới độ rộng mới', () => {
  const view = render(<GoalBar label="x" now={5} max={20} percent={25} />)
  view.rerender(<GoalBar label="x" now={10} max={20} percent={50} />)
  expect(calls).toEqual([{ from: '25%', to: '50%' }])
})
