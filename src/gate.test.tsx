import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Giả như app đã có khóa Supabase, để thử cổng đăng nhập
const cloud = vi.hoisted(() => ({ state: { email: null as string | null, status: 'idle', syncedAt: 0, ready: true, guest: false } }))
const signIn = vi.hoisted(() => vi.fn(async () => {}))
const signUp = vi.hoisted(() => vi.fn(async () => true))
vi.mock('./lib/cloud', async (original) => ({
  ...(await original<typeof import('./lib/cloud')>()),
  cloudReady: true,
  signInWithPassword: signIn,
  signUpWithPassword: signUp,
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
  expect(screen.getByRole('textbox', { name: 'Tên đăng nhập' })).toBeTruthy()
  expect(screen.getByLabelText('Mật khẩu')).toBeTruthy()
  expect(screen.queryByRole('navigation')).toBeNull()
})

const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } })

test('đăng nhập bằng tên và mật khẩu', async () => {
  show()
  type('Tên đăng nhập', 'Khanh')
  type('Mật khẩu', '123456')
  fireEvent.click(screen.getAllByRole('button', { name: 'Đăng nhập' }).at(-1)!)
  await vi.waitFor(() => expect(signIn).toHaveBeenCalledWith('Khanh', '123456'))
})

test('tạo tài khoản: kiểm tra tên, độ dài và gõ lại mật khẩu', async () => {
  show()
  fireEvent.click(screen.getByRole('tab', { name: 'Tạo tài khoản' }))
  type('Tên đăng nhập', 'a b')
  type('Mật khẩu', '123456')
  type('Gõ lại mật khẩu', '123456')
  fireEvent.click(screen.getAllByRole('button', { name: 'Tạo tài khoản' }).at(-1)!)
  expect((await screen.findByRole('alert')).textContent).toMatch(/3–30 ký tự/)
  type('Tên đăng nhập', 'khanh')
  type('Gõ lại mật khẩu', '1234567')
  fireEvent.click(screen.getAllByRole('button', { name: 'Tạo tài khoản' }).at(-1)!)
  expect((await screen.findByRole('alert')).textContent).toMatch(/chưa giống/)
  type('Gõ lại mật khẩu', '123456')
  fireEvent.click(screen.getAllByRole('button', { name: 'Tạo tài khoản' }).at(-1)!)
  await vi.waitFor(() => expect(signUp).toHaveBeenCalledWith('khanh', '123456'))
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
  expect(screen.queryByRole('textbox', { name: 'Tên đăng nhập' })).toBeNull()
  expect(screen.getByRole('status')).toBeTruthy()
})
