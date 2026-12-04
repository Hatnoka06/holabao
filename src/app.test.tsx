import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const open = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('có đủ 5 mục điều hướng theo SPEC', () => {
  open()
  const nav = screen.getByRole('navigation')
  expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
    'Hôm nay', 'Lộ trình', 'Ôn tập', 'Từ điển', 'Hồ sơ',
  ])
})

test('đổi sang tiếng Anh thì giao diện đổi và được ghi nhớ', () => {
  open('/settings')
  fireEvent.click(screen.getByRole('radio', { name: 'English' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Settings')
  expect(localStorage.getItem('holabao.lang')).toBe('en')
  expect(document.documentElement.lang).toBe('en')
})

test('lộ trình có ES đến C2 và ZH đến HSK 6', () => {
  open('/path')
  for (const level of ['A1', 'B2', 'C2', 'HSK 1', 'HSK 6']) {
    expect(screen.getByText(level)).toBeTruthy()
  }
})

test('tắt màu thanh điệu thì được ghi nhớ', () => {
  open('/settings')
  fireEvent.click(screen.getByRole('checkbox', { name: 'Màu thanh điệu' }))
  expect(localStorage.getItem('holabao.toneColors')).toBe('off')
})

test('đường dẫn lạ quay về Hôm nay', () => {
  open('/khong-co')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hôm nay')
})
