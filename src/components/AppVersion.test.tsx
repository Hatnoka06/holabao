import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'
import AppVersion from './AppVersion'

const reload = vi.fn()
let listeners: Record<string, () => void> = {}

function stubWorker(reg: Partial<ServiceWorkerRegistration> | undefined) {
  listeners = {}
  Object.defineProperty(navigator, 'serviceWorker', {
    configurable: true,
    value: {
      getRegistration: async () => reg,
      addEventListener: (name: string, fn: () => void) => void (listeners[name] = fn),
    },
  })
}

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  vi.stubGlobal('location', { reload })
  Object.defineProperty(navigator, 'onLine', { configurable: true, value: true })
  reload.mockClear()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const show = () => render(<SettingsProvider><AppVersion /></SettingsProvider>)
const press = () => fireEvent.click(screen.getByRole('button', { name: 'Kiểm tra bản mới' }))

test('hiện giờ build của bản đang chạy', () => {
  stubWorker(undefined)
  show()
  expect(screen.getByText(/Phiên bản app/)).toBeTruthy()
})

test('không có bản mới thì báo đang dùng bản mới nhất', async () => {
  stubWorker({ update: vi.fn(async () => undefined), installing: null, waiting: null } as never)
  show()
  press()
  expect(await screen.findByText('Bạn đang dùng bản mới nhất.')).toBeTruthy()
  expect(reload).not.toHaveBeenCalled()
})

test('có bản mới thì tải về rồi tự mở lại', async () => {
  const next = { postMessage: vi.fn() }
  stubWorker({ update: vi.fn(async () => undefined), installing: next, waiting: null } as never)
  show()
  press()
  expect(await screen.findByText(/Đang tải bản mới/)).toBeTruthy()
  listeners.controllerchange()
  expect(reload).toHaveBeenCalled()
})

test('mất mạng thì nói rõ', async () => {
  Object.defineProperty(navigator, 'onLine', { configurable: true, value: false })
  stubWorker(undefined)
  show()
  press()
  expect(await screen.findByText('Không có mạng, chưa kiểm tra được.')).toBeTruthy()
})
