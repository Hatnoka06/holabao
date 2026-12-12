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

const openPath = async () => {
  render(
    <MemoryRouter initialEntries={['/path']}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
}

test('câu "Làm đạt bài kiểm tra của Unit trước" không lặp trên từng thẻ khóa', async () => {
  await openPath()
  expect(screen.queryAllByText(/Làm đạt bài kiểm tra của Unit trước/).length).toBeLessThanOrEqual(1)
})

test('chỉ cấp đang học mở sẵn; cấp khác đóng', async () => {
  await openPath()
  expect(screen.getByRole('button', { name: /HSK 1/ }).getAttribute('aria-expanded')).toBe('true')
  expect(screen.getByRole('button', { name: /HSK 2/ }).getAttribute('aria-expanded')).toBe('false')
})
