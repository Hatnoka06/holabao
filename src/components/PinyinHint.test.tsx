import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SettingsProvider } from '../settings'
import Options from './Options'
import { PinyinScope, PinyinToggle, PinyinUnder } from './PinyinHint'

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const pinyins = () => [...document.querySelectorAll('[lang="zh-Latn"]')].map((e) => e.textContent)
const show = () =>
  render(
    <SettingsProvider>
      <PinyinScope>
        <p>你好<PinyinUnder text="你好" /></p>
        <PinyinToggle texts={['你好', '谢谢']} />
        <Options options={['谢谢', '再见']} answer={0} lang="zh-CN" onPick={() => {}} />
      </PinyinScope>
    </SettingsProvider>,
  )

test('tự động: HSK 1 luôn có pinyin dưới đề và đáp án', () => {
  show()
  expect(pinyins()).toContain('nǐ hǎo')
  expect(screen.getByRole('button', { name: /^谢谢xièxie/ })).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Xem pinyin' })).toBeNull()
})

test('chạm để hiện: ẩn trước, bấm "Xem pinyin" thì hiện cả đề lẫn đáp án', () => {
  localStorage.setItem('holabao.pinyinHelp', 'tap')
  show()
  expect(pinyins()).not.toContain('nǐ hǎo')
  fireEvent.click(screen.getByRole('button', { name: 'Xem pinyin' }))
  expect(pinyins()).toContain('nǐ hǎo')
  expect(screen.getByRole('button', { name: /^谢谢xièxie/ })).toBeTruthy()
})

test('ẩn: không có pinyin, không có nút', () => {
  localStorage.setItem('holabao.pinyinHelp', 'off')
  show()
  expect(pinyins()).not.toContain('nǐ hǎo')
  expect(screen.queryByRole('button', { name: 'Xem pinyin' })).toBeNull()
})
