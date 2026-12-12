import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from '../App'
import { dayKey } from '../lib/progress'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.study', 'zh')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const open = async (path: string) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  await screen.findByRole('heading', { level: 1 })
}

test('Cài đặt có mục tiêu tuần; bật nhắc học thì lưu giờ 20:00', async () => {
  await open('/settings')
  expect(screen.getByText('Mục tiêu tuần: số ngày học')).toBeTruthy()
  fireEvent.click(screen.getByRole('checkbox', { name: 'Nhắc học mỗi ngày' }))
  expect(localStorage.getItem('holabao.reminder')).toBe('20:00')
})

test('Hôm nay hiện dải nhắc khi đã đến giờ và chưa học; "Để lát nữa" tắt trong ngày', async () => {
  localStorage.setItem('holabao.reminder', '00:00')
  await open('/')
  expect(screen.getByRole('status').textContent).toContain('Hôm nay bạn chưa học')
  fireEvent.click(screen.getByRole('button', { name: 'Để lát nữa' }))
  expect(screen.queryByText('Hôm nay bạn chưa học. Học 10 phút nhé!')).toBeNull()
  expect(localStorage.getItem('holabao.reminderShown')).toBe(dayKey(new Date()))
})

test('Hôm nay ghi tiến độ tuần theo mục tiêu đã chọn', async () => {
  localStorage.setItem('holabao.weekGoal', '3')
  await open('/')
  expect(document.querySelector('b.num')?.textContent).toBe('0/3')
})

test('đang mở Cài đặt mà tài khoản gửi cài đặt về thì mục tiêu tuần và giờ nhắc hiện giá trị mới', async () => {
  const { act } = await import('@testing-library/react')
  const { applyPrefs } = await import('../lib/prefs')
  await open('/settings')
  expect((screen.getByRole('radio', { name: '5' }) as HTMLInputElement).checked).toBe(true)
  act(() => applyPrefs({ 'holabao.weekGoal': '3', 'holabao.reminder': '07:30' }))
  expect((screen.getByRole('radio', { name: '3' }) as HTMLInputElement).checked).toBe(true)
  expect((screen.getByLabelText('Nhắc lúc') as HTMLInputElement).value).toBe('07:30')
})
