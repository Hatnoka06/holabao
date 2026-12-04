import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'
import UpdatePrompt from './UpdatePrompt'

const sw = vi.hoisted(() => ({ needRefresh: false, update: vi.fn() }))
vi.mock('virtual:pwa-register/react', () => ({
  useRegisterSW: () => ({ needRefresh: [sw.needRefresh, vi.fn()], updateServiceWorker: sw.update }),
}))

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})

const show = () => render(<SettingsProvider><UpdatePrompt /></SettingsProvider>)

test('không có bản mới thì không hiện gì', () => {
  sw.needRefresh = false
  show()
  expect(screen.queryByRole('button')).toBeNull()
})

test('có bản mới: bấm để kích hoạt và tải lại', () => {
  sw.needRefresh = true
  show()
  fireEvent.click(screen.getByRole('button', { name: 'Có bản mới, tải lại' }))
  expect(sw.update).toHaveBeenCalledWith(true)
})
