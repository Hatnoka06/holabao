import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

// Các màn tải sau (lazy): chờ tiêu đề trang hiện ra
const open = async (path = '/') => {
  const view = render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
  return view
}

test('có đủ 5 mục điều hướng theo SPEC', async () => {
  await open()
  const nav = screen.getByRole('navigation')
  expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
    'Hôm nay', 'Lộ trình', 'Ôn tập', 'Từ điển', 'Hồ sơ',
  ])
})

test('đổi sang tiếng Anh thì giao diện đổi và được ghi nhớ', async () => {
  await open('/settings')
  fireEvent.click(screen.getByRole('radio', { name: 'English' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Settings')
  expect(localStorage.getItem('holabao.lang')).toBe('en')
  expect(document.documentElement.lang).toBe('en')
})

test('lộ trình theo thứ tiếng đang chọn: ZH đến HSK 6, ES đến C2', async () => {
  await open('/path')
  for (const level of ['HSK 1', 'HSK 6']) expect(screen.getByText(level)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Español' }))
  for (const level of ['A1', 'B2', 'C2']) expect(screen.getByText(level)).toBeTruthy()
  expect(localStorage.getItem('holabao.study')).toBe('es')
})

test('Hôm nay: một nút Học tiếp, không checkbox, ô hôm nay ghi chữ, linh vật đổi theo thứ tiếng', async () => {
  await open('/')
  expect((await screen.findAllByRole('link', { name: 'Học tiếp' })).length).toBe(1)
  expect(screen.queryByRole('checkbox')).toBeNull()
  expect(document.querySelector('[aria-current="date"]')!.textContent).toContain('Hôm nay')
  expect(document.querySelector('[data-art="mascots/bao-sleep"]')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Español' }))
  expect(document.querySelector('[data-art="mascots/churro-sleep"]')).toBeTruthy()
  expect(document.querySelector('[data-art="mascots/bao-sleep"]')).toBeNull()
})

test('tắt màu thanh điệu thì được ghi nhớ', async () => {
  await open('/settings')
  fireEvent.click(screen.getByRole('checkbox', { name: 'Màu thanh điệu' }))
  expect(localStorage.getItem('holabao.toneColors')).toBe('off')
})

test('đường dẫn lạ quay về Hôm nay', async () => {
  await open('/khong-co')
  expect(await screen.findByText('Kế hoạch hôm nay')).toBeTruthy()
})

test('học hết một bài từ đầu đến cuối', async () => {
  await open('/lesson/es.a1.u01')
  for (let guard = 0; guard < 60; guard++) {
    await new Promise((r) => setTimeout(r, 5))
    if (screen.queryByText('Xong bài rồi!')) break
    const next = screen.queryByRole('button', { name: 'Tiếp tục' }) as HTMLButtonElement | null
    if (next && !next.disabled) fireEvent.click(next)
    else if (screen.queryByText('Ghép cặp')) {
      const [left, right] = [...document.querySelectorAll('.grid-cols-2 > div')].map((c) => [...c.querySelectorAll('button')])
      for (const term of left) {
        fireEvent.click(term)
        for (const option of right) if (!option.disabled) fireEvent.click(option)
      }
    } else if (screen.queryByRole('textbox')) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'x' } })
      fireEvent.click(screen.getByRole('button', { name: 'Kiểm tra' }))
    } else {
      const option = document.querySelector('[data-key="1"]')
      if (option) fireEvent.click(option)
    }
  }
  expect(screen.getByText('Xong bài rồi!')).toBeTruthy()
  await new Promise((r) => setTimeout(r, 100))
  // 4 từ mới (mục tiêu 10 phút), mỗi từ 2 hướng thẻ
  const { db } = await import('./lib/db')
  expect(await db.reviewStates.count()).toBe(8)
  // Lưu tiến độ xong không được đổi danh sách từ của bài đang mở
  expect(screen.getByText(/Đúng ngay lần đầu/).textContent).toMatch(/\/4$/)
  expect(screen.queryByText(/Đã đủ từ mới/)).toBeNull()
})
