import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'

const adopt = vi.hoisted(() => vi.fn(async () => {}))
const cloud = vi.hoisted(() => ({ state: { email: 'ban@example.com', status: 'otherUser', syncedAt: 0, ready: true, guest: false } }))
vi.mock('../lib/cloud', async (original) => ({
  ...(await original<typeof import('../lib/cloud')>()),
  cloudReady: true,
  useCloud: () => cloud.state,
  adoptDevice: adopt,
  syncNow: async () => {},
}))
const { default: Account } = await import('./Account')

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})

test('máy giữ tiến độ tài khoản khác: có nút gộp vào tài khoản này, hỏi trước khi gộp', () => {
  vi.stubGlobal('confirm', () => true)
  render(<SettingsProvider><Account /></SettingsProvider>)
  fireEvent.click(screen.getByRole('button', { name: 'Đưa tiến độ máy này vào tài khoản này' }))
  expect(adopt).toHaveBeenCalled()
})
