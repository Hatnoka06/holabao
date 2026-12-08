import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SCENES, TAPS, TOO_MUCH } from '../lib/coupleScript'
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
  const said = [...JSON.stringify(SCENES).matchAll(/"vi":"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`))
  expect(said).toContain(document.querySelector('.bubble')!.textContent)
})

test('khuya chưa học thì hai bạn ngủ', () => {
  show(true)
  expect(document.querySelector('[data-art="mascots/bao-sleep"]')).toBeTruthy()
  expect(document.querySelector('[data-art="mascots/churro-sleep"]')).toBeTruthy()
})

test('chọc Bao năm lần liền: Churro chạy tới bênh', async () => {
  show()
  const bao = document.querySelector('.walker[data-who="bao"] button')!
  for (let i = 0; i < 5; i++) fireEvent.pointerDown(bao)
  const defend = TOO_MUCH.bao.flatMap((b) => ('say' in b ? [b.line.vi] : 'both' in b ? b.both.flatMap((x) => ('say' in x ? [x.line.vi] : [])) : []))
  let heard = ''
  for (let i = 0; i < 60 && !defend.includes(heard); i++) {
    await act(() => vi.advanceTimersByTimeAsync(250))
    heard = document.querySelector('.bubble[data-who="churro"]')?.textContent ?? document.querySelector('.bubble[data-who="bao"]')?.textContent ?? ''
  }
  expect(defend).toContain(heard)
})

test('có phông nền khi đặt stage, ngủ thì đội mũ ngủ', () => {
  render(<SettingsProvider><Couple sleepy stage="night" /></SettingsProvider>)
  expect(document.querySelector('.backdrop[data-backdrop="night"]')).toBeTruthy()
  expect(document.querySelector('[data-art="mascots/bao-sleep"] .m-wear')).toBeTruthy()
})
