import 'fake-indexeddb/auto'
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.study', 'zh')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const open = async () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
}

test('kế hoạch hôm nay nằm trước lưới tính năng', async () => {
  await open()
  const plan = await screen.findByRole('heading', { name: 'Kế hoạch hôm nay' })
  const features = screen.getByRole('heading', { name: 'Hôm nay học gì?' })
  expect(plan.compareDocumentPosition(features) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

test('lưới chính có 6 mục; 3 công cụ nằm trong danh sách riêng', async () => {
  await open()
  const main = screen.getByRole('list', { name: 'Học chính' })
  expect(within(main).getAllByRole('link')).toHaveLength(6)
  const tools = screen.getByRole('list', { name: 'Công cụ' })
  for (const name of [/Kiểm tra nhanh/, /Từ điển/, /Lộ trình/]) expect(within(tools).getByRole('link', { name })).toBeTruthy()
})

test('không còn cỡ chữ tùy ý trong Hôm nay', async () => {
  const { readFileSync } = await import('node:fs')
  const src = readFileSync('src/pages/Today.tsx', 'utf8')
  expect(src).not.toMatch(/text-\[[0-9.]+(rem|px)\]/)
})
