import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Crash from './Crash'

function Boom(): never {
  throw new Error('hỏng')
}

describe('Crash', () => {
  it('lỗi khi chạy thì hiện thông báo và nút tải lại, không để trang trắng', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <Crash>
        <Boom />
      </Crash>,
    )
    expect(screen.getByRole('alert')).toBeTruthy()
    expect(screen.getByRole('button', { name: /Tải lại/ })).toBeTruthy()
    spy.mockRestore()
  })
  it('bình thường thì hiện nội dung', () => {
    render(<Crash><p>xin chào</p></Crash>)
    expect(screen.getByText('xin chào')).toBeTruthy()
  })
})
