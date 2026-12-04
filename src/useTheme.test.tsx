import { act, renderHook } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import { useTheme } from './useTheme'

beforeEach(() => {
  localStorage.clear()
  document.head.innerHTML = '<link rel="icon" href="/brand/logo/favicon.svg">'
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})

test('favicon đổi sang app-icon-dark khi ở chế độ tối', () => {
  const href = () => document.querySelector('link[rel="icon"]')!.getAttribute('href')
  const { result } = renderHook(() => useTheme())
  expect(href()).toBe('/brand/logo/favicon.svg')
  act(() => result.current[1]('dark'))
  expect(href()).toBe('/brand/logo/app-icon-dark.svg')
  act(() => result.current[1]('light'))
  expect(href()).toBe('/brand/logo/favicon.svg')
})
