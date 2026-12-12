import 'fake-indexeddb/auto'
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { units } from '../content'
import { SettingsProvider } from '../settings'
import Locked from './Locked'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.study', 'zh')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const unit1 = units.find((u) => u.id === 'zh.hsk1.u01')!

test('Unit 1 HSK 1 khóa: chỉ bước đầu là nút đặc, bước sau là nút viền', () => {
  render(
    <MemoryRouter>
      <SettingsProvider>
        <Locked unit={unit1} />
      </SettingsProvider>
    </MemoryRouter>,
  )
  const steps = within(document.body).getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('/intro/'))
  expect(steps.map((a) => a.getAttribute('href'))).toEqual(['/intro/pinyin', '/intro/hanzi'])
  expect(steps[0].className).toContain('bg-accent')
  expect(steps[1].className).not.toContain('bg-accent')
  expect(steps[0].textContent).toMatch(/1/)
  expect(steps[1].textContent).toMatch(/2/)
})
