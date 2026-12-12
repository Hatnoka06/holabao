import 'fake-indexeddb/auto'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.study', 'zh')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const openPractice = async () => {
  render(
    <MemoryRouter initialEntries={['/practice']}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
}

test('danh sách Unit gom theo cấp; chỉ cấp đang học mở sẵn', async () => {
  await openPractice()
  expect(screen.getByRole('button', { name: 'HSK 1', expanded: true })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'HSK 2' }).getAttribute('aria-expanded')).toBe('false')
  expect(screen.getByRole('button', { name: 'HSK 6' }).getAttribute('aria-expanded')).toBe('false')
})

test('cấp đã mở cho thấy các Unit và liên kết tới từng Unit', async () => {
  await openPractice()
  expect(screen.getByRole('button', { name: /Chào hỏi và giới thiệu/ })).toBeTruthy()
})

test('một thẻ dẫn đầu (không xếp 4 ô bằng nhau); cấp đang học nổi lên ở thi thử', async () => {
  await openPractice()
  const lead = document.querySelectorAll('a[data-lead]')
  expect(lead.length).toBe(1)
  expect(screen.getByText('Cấp đang học')).toBeTruthy()
})
