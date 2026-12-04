import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Icon } from './Art'

test('icon nằm trong ô nền, chiếm 75% ô', () => {
  const { container } = render(<Icon name="home" size={40} />)
  const tile = container.firstElementChild as HTMLElement
  expect(tile.classList.contains('chip')).toBe(true)
  expect(tile.style.width).toBe('40px')
  expect(tile.style.height).toBe('40px')
  expect((tile.firstElementChild as HTMLElement).style.width).toBe('30px')
})
