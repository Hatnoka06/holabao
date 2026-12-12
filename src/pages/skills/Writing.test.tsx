import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../../settings'
import { Dictate } from './Writing'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.lang', 'en')
  localStorage.setItem('holabao.show', JSON.stringify({ vi: false, en: true }))
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

test('chính tả: sau khi nộp, câu nghĩa hiện tiếng Anh, không hiện tiếng Việt', () => {
  const item = { id: 'x', text: 'Hola', vi: 'Xin chào', en: 'Hello' }
  render(
    <SettingsProvider>
      <Dictate item={item} answer={() => {}} next={() => {}} />
    </SettingsProvider>,
  )
  fireEvent.change(document.querySelector('#dictation')!, { target: { value: 'Hola' } })
  fireEvent.submit(document.querySelector('form')!)
  expect(screen.getByText('Hello')).toBeTruthy()
  expect(screen.queryByText('Xin chào')).toBeNull()
})
