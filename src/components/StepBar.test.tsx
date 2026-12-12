import { readFileSync } from 'node:fs'
import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import StepBar from './StepBar'

test('thanh tiến độ báo đúng vị trí và độ rộng', () => {
  const { getByRole } = render(<StepBar now={3} max={12} />)
  const bar = getByRole('progressbar')
  expect(bar.getAttribute('aria-valuenow')).toBe('3')
  expect((bar.firstChild as HTMLElement).style.transform).toMatch(/^translateX\(max\(-75%, /)
})

test('mọi màn làm bài dùng chung StepBar (đồng nhất)', () => {
  for (const f of ['src/components/Series.tsx', 'src/pages/Lesson.tsx', 'src/pages/Exam.tsx', 'src/pages/skills/Speaking.tsx']) {
    const s = readFileSync(f, 'utf8')
    expect(s, f).toMatch(/<StepBar /)
    expect(s, f).not.toMatch(/role="progressbar"/)
  }
})

test('màn hẹp: thanh tiến độ của bài làm và Từ vựng xuống một hàng riêng', () => {
  for (const f of ['src/components/Series.tsx', 'src/pages/Lesson.tsx']) expect(readFileSync(f, 'utf8'), f).toMatch(/<StepBar [^>]*basis-full/)
})
