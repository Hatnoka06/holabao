import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SCENES, TAPS } from '../lib/coupleScript'
import { SettingsProvider } from '../settings'
import Couple from './Couple'

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const show = (sleepy = false) => render(<SettingsProvider><Couple sleepy={sleepy} /></SettingsProvider>)
const bubble = (who: string) => document.querySelector(`.bubble[data-who="${who}"]`)?.textContent ?? ''

test('có cả Bao và Churro; chạm vào Churro thì Churro cáu', () => {
  show()
  expect(document.querySelector('[data-art^="mascots/bao-"]')).toBeTruthy()
  expect(document.querySelector('[data-art^="mascots/churro-"]')).toBeTruthy()
  fireEvent.pointerDown(document.querySelector('.walker[data-who="churro"] button')!)
  expect(TAPS.churro.map((x) => x.line.vi)).toContain(bubble('churro'))
})

test('tự diễn cảnh: sau một lúc có người nói', async () => {
  show()
  for (let i = 0; i < 40 && !document.querySelector('.bubble'); i++) await act(() => vi.advanceTimersByTimeAsync(250))
  const said = SCENES.flat().flatMap((b) => ('line' in b ? [b.line.vi] : []))
  expect(said).toContain(document.querySelector('.bubble')!.textContent)
})

test('khuya chưa học thì hai bạn ngủ', () => {
  show(true)
  expect(document.querySelector('[data-art="mascots/bao-sleep"]')).toBeTruthy()
  expect(document.querySelector('[data-art="mascots/churro-sleep"]')).toBeTruthy()
})
