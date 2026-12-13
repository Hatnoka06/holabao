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

test('Hôm nay học gì? không lặp mục của kế hoạch; 3 công cụ nằm trong danh sách riêng', async () => {
  await open()
  // Người mới: kế hoạch là phần nhập môn, nên cả 6 kỹ năng đều nằm ngoài kế hoạch
  const plan = screen.getByRole('heading', { name: 'Kế hoạch hôm nay' }).closest('section, div')!.parentElement!
  const planLinks = new Set(within(plan).getAllByRole('link').map((a) => a.getAttribute('href')))
  const main = screen.getByRole('list', { name: 'Học chính' })
  for (const a of within(main).getAllByRole('link')) expect(planLinks.has(a.getAttribute('href'))).toBe(false)
  const tools = screen.getByRole('list', { name: 'Công cụ' })
  for (const name of [/Kiểm tra nhanh/, /Từ điển/, /Lộ trình/]) expect(within(tools).getByRole('link', { name })).toBeTruthy()
})

test('notInPlan bỏ kỹ năng đã có trong kế hoạch (so theo đường dẫn)', async () => {
  const { notInPlan } = await import('../lib/plan')
  const skills = ['/lesson/u1', '/unit/u1/grammar', '/unit/u1/speaking'].map((to) => ({ to }))
  const plan = [{ to: '/review' }, { to: '/lesson/u1' }, { to: '/unit/u1/grammar' }]
  expect(notInPlan(skills, plan)).toEqual([{ to: '/unit/u1/speaking' }])
  expect(notInPlan(skills, [])).toHaveLength(3)
})

test('không còn cỡ chữ tùy ý trong Hôm nay', async () => {
  const { readFileSync } = await import('node:fs')
  const src = readFileSync('src/pages/Today.tsx', 'utf8')
  expect(src).not.toMatch(/text-\[[0-9.]+(rem|px)\]/)
})

test('cột Lộ trình là thẻ tóm tắt: Unit đang học, % tiến độ, nút mở Lộ trình; không liệt kê mọi Unit', async () => {
  await open()
  const card = screen.getByRole('region', { name: 'Lộ trình của bạn' })
  expect(within(card).getByText('Chào hỏi và giới thiệu')).toBeTruthy()
  expect(within(card).getAllByText(/\d+%/).length).toBeGreaterThan(0)
  expect(within(card).getByRole('link', { name: 'Mở Lộ trình' }).getAttribute('href')).toBe('/path')
  expect(within(card).queryByText('Gia đình')).toBeNull()
})

test('góc trò chuyện chỉ hiện 3 gợi ý, bấm Thêm thì hiện hết', async () => {
  const { fireEvent } = await import('@testing-library/react')
  await open()
  const corner = screen.getByRole('region', { name: 'Góc của Bao và Churro' })
  const chips = () => corner.querySelectorAll('button.chat-chip')
  expect(chips()).toHaveLength(3)
  fireEvent.click(within(corner).getByRole('button', { name: 'Thêm' }))
  expect(chips().length).toBeGreaterThan(3)
  expect(within(corner).getByRole('button', { name: 'Thu gọn' })).toBeTruthy()
})
