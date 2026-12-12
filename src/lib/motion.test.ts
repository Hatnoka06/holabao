import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Chuyển động: GSAP chỉ chạy khi người dùng không bật "giảm chuyển động"
const gsapTo = vi.fn()
vi.mock('gsap', () => ({ gsap: { to: (...args: unknown[]) => gsapTo(...args) } }))

import { animateWidth, prefersReducedMotion } from './motion'

const stubMotion = (reduce: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce') ? reduce : false, addEventListener() {}, removeEventListener() {} }))

beforeEach(() => gsapTo.mockClear())
afterEach(() => vi.unstubAllGlobals())

test('đọc đúng tùy chọn giảm chuyển động của hệ thống', () => {
  stubMotion(true)
  expect(prefersReducedMotion()).toBe(true)
  stubMotion(false)
  expect(prefersReducedMotion()).toBe(false)
})

test('giảm chuyển động: đặt độ rộng luôn, không gọi GSAP', () => {
  stubMotion(true)
  const el = document.createElement('span')
  animateWidth(el, 40)
  expect(el.style.width).toBe('40%')
  expect(gsapTo).not.toHaveBeenCalled()
})

test('bình thường: thanh chạy bằng GSAP, dưới 300ms, chỉ đổi width', () => {
  stubMotion(false)
  const el = document.createElement('span')
  animateWidth(el, 60)
  expect(gsapTo).toHaveBeenCalledTimes(1)
  const [target, vars] = gsapTo.mock.calls[0]
  expect(target).toBe(el)
  expect(vars.width).toBe('60%')
  expect(vars.duration).toBeLessThan(0.3)
})
