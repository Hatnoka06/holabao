import 'fake-indexeddb/auto'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'
import StudySettings from './StudySettings'
import { EsPron } from './WordCard'

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const show = (ui: 'vi' | 'en') => {
  localStorage.setItem('holabao.lang', ui)
  return render(<SettingsProvider><EsPron text="adiós" /></SettingsProvider>)
}

test('giao diện tiếng Việt: hiện phiên âm kiểu Việt trong ngoặc vuông', () => {
  show('vi')
  expect(document.body.textContent).toMatch(/\[.+\]/)
})

test('giao diện tiếng Anh: ẩn phiên âm kiểu Việt', () => {
  show('en')
  expect(document.body.textContent).toBe('')
})

test('giao diện tiếng Anh: Cài đặt không hiện công tắc phiên âm (không có tác dụng)', () => {
  localStorage.setItem('holabao.lang', 'en')
  render(<SettingsProvider><StudySettings /></SettingsProvider>)
  expect(screen.queryByText('Spanish reading guide')).toBeNull()
})

test('giao diện tiếng Việt: Cài đặt vẫn có công tắc phiên âm', () => {
  localStorage.setItem('holabao.lang', 'vi')
  render(<SettingsProvider><StudySettings /></SettingsProvider>)
  expect(screen.getByText('Cách đọc tiếng Tây Ban Nha')).toBeTruthy()
})
