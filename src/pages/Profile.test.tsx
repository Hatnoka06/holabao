import 'fake-indexeddb/auto'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.study', 'es')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

test('Hồ sơ mới: huy hiệu kế tiếp có tiến độ; lịch trống có lời của Bao & Churro thay cho ô xám', async () => {
  render(<MemoryRouter initialEntries={['/profile']}><App /></MemoryRouter>)
  await screen.findByRole('heading', { level: 1, name: 'Hồ sơ' })
  expect(await screen.findByText('Huy hiệu kế tiếp')).toBeTruthy()
  expect(screen.getByText('Còn 7 ngày')).toBeTruthy()
  expect(screen.getByText(/Mỗi ngày học xong sẽ tô một ô/)).toBeTruthy()
  expect(screen.queryByRole('img', { name: /Check-in/ })).toBeNull()
})
