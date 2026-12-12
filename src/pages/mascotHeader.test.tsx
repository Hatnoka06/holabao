import 'fake-indexeddb/auto'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.study', 'es')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

// Tiêu chí cá tính: Bao hoặc Churro chào ở đầu những trang chưa có linh vật
for (const path of ['/settings', '/dictionary', '/review'])
  test(`${path}: có linh vật ở đầu trang`, async () => {
    render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
    const h1 = await screen.findByRole('heading', { level: 1 })
    expect(h1.parentElement!.querySelector('[data-art^="mascots/"]')).not.toBeNull()
  })
