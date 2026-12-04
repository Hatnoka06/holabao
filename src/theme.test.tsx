import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { readMode, resolveTheme } from './theme'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
})
afterEach(cleanup)

test('chế độ hệ thống đi theo thiết bị', () => {
  expect(resolveTheme('system', true)).toBe('dark')
  expect(resolveTheme('system', false)).toBe('light')
  expect(resolveTheme('light', true)).toBe('light')
})

test('giá trị lưu sai thì quay về hệ thống', () => {
  localStorage.setItem('holabao.theme', 'tim')
  expect(readMode()).toBe('system')
})

test('chọn Tối thì đổi giao diện và ghi nhớ', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('radio', { name: 'Tối' }))
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  expect(localStorage.getItem('holabao.theme')).toBe('dark')
})
