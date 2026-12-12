import { readFileSync } from 'node:fs'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'
import Verdict from './Verdict'
import { Why } from './Why'

afterEach(cleanup)
vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
vi.mock('../lib/useAnswerSound', () => ({ useAnswerSound: () => {} }))

test('"Vì sao?" thu gọn sẵn, bấm để mở', () => {
  render(<SettingsProvider><Why><p>giải thích</p></Why></SettingsProvider>)
  const box = screen.getByText('Vì sao?').closest('details')!
  expect(box).not.toBeNull()
  expect(box.open).toBe(false)
})

test('phản hồi không kéo trang xuống: nút Tiếp tục nhận focus mà không cuộn', () => {
  const focus = vi.spyOn(HTMLElement.prototype, 'focus')
  render(<SettingsProvider><Verdict lang="es" correct={false} onNext={() => {}}><p>x</p></Verdict></SettingsProvider>)
  expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  expect(readFileSync('src/components/Verdict.tsx', 'utf8')).not.toMatch(/autoFocus/)
})
