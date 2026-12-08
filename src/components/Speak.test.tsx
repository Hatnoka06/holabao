import { act, cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'

const speak = vi.fn(() => true)
vi.mock('../lib/tts', async (orig) => ({ ...(await orig<typeof import('../lib/tts')>()), speak: (...args: unknown[]) => speak(...(args as [])) }))

const { default: Speak } = await import('./Speak')

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} })))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('bài nghe tự đọc đúng một lần, đổi câu thì đọc câu mới', async () => {
  vi.useFakeTimers()
  const { rerender } = render(<SettingsProvider><Speak text="hola" lang="es" big autoPlay /></SettingsProvider>)
  await act(() => vi.advanceTimersByTimeAsync(500))
  rerender(<SettingsProvider><Speak text="hola" lang="es" big autoPlay /></SettingsProvider>)
  await act(() => vi.advanceTimersByTimeAsync(500))
  expect(speak).toHaveBeenCalledTimes(1)
  rerender(<SettingsProvider><Speak text="adiós" lang="es" big autoPlay /></SettingsProvider>)
  await act(() => vi.advanceTimersByTimeAsync(500))
  expect(speak).toHaveBeenCalledTimes(2)
  vi.useRealTimers()
})

test('nút loa thường không tự đọc', async () => {
  speak.mockClear()
  vi.useFakeTimers()
  render(<SettingsProvider><Speak text="hola" lang="es" /></SettingsProvider>)
  await act(() => vi.advanceTimersByTimeAsync(500))
  expect(speak).not.toHaveBeenCalled()
  vi.useRealTimers()
})
