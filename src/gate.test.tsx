import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Giả như app đã có khóa Supabase, để thử cổng đăng nhập
const cloud = vi.hoisted(() => ({ state: { email: null as string | null, status: 'idle', syncedAt: 0, ready: true, guest: false } }))
vi.mock('./lib/cloud', () => ({
  cloudReady: true,
  useCloud: () => cloud.state,
  scheduleSync: () => {},
  syncNow: async () => {},
  signOut: async () => {},
  sendLogin: async () => {},
  confirmCode: async () => {},
  continueAsGuest: () => {
    cloud.state = { ...cloud.state, guest: true }
  },
}))
const { default: App } = await import('./App')

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  cloud.state = { email: null, status: 'idle', syncedAt: 0, ready: true, guest: false }
})
afterEach(cleanup)

const show = () => render(<MemoryRouter><App /></MemoryRouter>)

test('chưa đăng nhập thì mở màn đăng nhập trước', async () => {
  show()
  expect(screen.getByRole('heading', { name: 'Đăng nhập để tự lưu tiến độ' })).toBeTruthy()
  expect(screen.getByRole('textbox', { name: 'Email' })).toBeTruthy()
  expect(screen.queryByRole('navigation')).toBeNull()
})

test('gửi email xong thì hiện ô nhập mã', async () => {
  show()
  fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), { target: { value: 'a@b.c' } })
  fireEvent.click(screen.getByRole('button', { name: 'Gửi email đăng nhập' }))
  expect(await screen.findByRole('textbox', { name: 'Mã trong email' })).toBeTruthy()
})

test('đã đăng nhập hoặc chọn học thử thì vào thẳng app', async () => {
  cloud.state = { ...cloud.state, email: 'a@b.c' }
  const view = show()
  expect(await screen.findByRole('navigation')).toBeTruthy()
  view.unmount()
  cloud.state = { ...cloud.state, email: null, guest: true }
  show()
  expect(await screen.findByRole('navigation')).toBeTruthy()
})

test('chưa biết máy đã đăng nhập chưa thì chờ, không nháy màn đăng nhập', () => {
  cloud.state = { ...cloud.state, ready: false }
  show()
  expect(screen.queryByRole('textbox', { name: 'Email' })).toBeNull()
  expect(screen.getByRole('status')).toBeTruthy()
})
