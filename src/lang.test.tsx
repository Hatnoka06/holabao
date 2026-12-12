import 'fake-indexeddb/auto'
import { act, cleanup, render, renderHook, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

// Nét viết chữ Hán cần tải dữ liệu từ trình duyệt; trong jsdom thì không có, nên thay bằng bản giả (chỉ phục vụ quét chữ)
vi.mock('hanzi-writer', () => {
  const noop = () => Promise.resolve()
  class Stub {
    constructor() {
      return new Proxy({}, { get: () => noop })
    }
    static create() {
      return new Stub()
    }
  }
  return { default: Stub }
})
import App from './App'
import { useMeaning } from './components/WordCard'
import { usePick } from './components/Sentence'
import { SettingsProvider, useSettings } from './settings'
import { entries } from './content'
import { finishSkill } from './lib/db'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('holabao.guest', '1')
  localStorage.setItem('holabao.lang', 'en')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

const wrapper = ({ children }: { children: React.ReactNode }) => <SettingsProvider>{children}</SettingsProvider>

test('lang en, bật mặc định: usePick và useMeaning trả tiếng Anh', () => {
  const pick = renderHook(() => usePick(), { wrapper }).result.current
  expect(pick({ vi: 'xin chào', en: 'hello' })).toBe('hello')
  const meaning = renderHook(() => useMeaning(), { wrapper }).result.current
  const entry = entries.find((e) => e.word.en && e.word.vi)!
  expect(meaning(entry)).toBe(entry.word.en)
})

test('lang en, bật cả hai: "english · tiếng việt"', () => {
  localStorage.setItem('holabao.show', JSON.stringify({ vi: true, en: true }))
  const pick = renderHook(() => usePick(), { wrapper }).result.current
  expect(pick({ vi: 'xin chào', en: 'hello' })).toBe('hello · xin chào')
  const entry = entries.find((e) => e.word.en && e.word.vi)!
  const meaning = renderHook(() => useMeaning(), { wrapper }).result.current
  expect(meaning(entry)).toBe(`${entry.word.en} · ${entry.word.vi}`)
})

// Chữ cái đặc trưng tiếng Việt: không có trong tiếng Tây Ban Nha, Trung (pinyin) hay tiếng Anh
const VI_LETTERS = /[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđơưĐƠƯ]/i

const ROUTES = [
  '/lesson/es.a1.u01', '/lesson/zh.hsk1.u01',
  '/unit/es.a1.u01/grammar', '/unit/es.a1.u01/reading', '/unit/es.a1.u01/listening', '/unit/es.a1.u01/writing', '/unit/es.a1.u01/test',
  '/unit/zh.hsk1.u01/grammar', '/unit/zh.hsk1.u01/reading', '/unit/zh.hsk1.u01/writing', '/unit/zh.hsk1.u01/listening', '/unit/zh.hsk1.u01/test',
  '/practice', '/practice/quiz', '/review', '/grammar', '/dictionary',
]

test.each(ROUTES)('lang en: %s không có chữ tiếng Việt trong nội dung', async (route) => {
  // Mở phần nhập môn để các Unit đầu được mở; nếu không, trang sẽ là màn khóa và việc quét vô nghĩa
  await finishSkill('es.sounds', 'intro')
  await finishSkill('zh.pinyin', 'intro')
  await finishSkill('zh.hanzi', 'intro')
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
  const title = await screen.findByRole('heading', { level: 1 })
  expect(title.textContent).not.toBe('Locked')
  await act(() => new Promise((r) => setTimeout(r, 50)))
  const main = document.querySelector('main') ?? document.body
  // Phiên âm tiếng Tây Ban Nha viết trong ngoặc vuông dùng chữ Latin theo cách người Việt đọc (xem OPEN_QUESTIONS): không tính là nội dung dịch
  // Dữ liệu Hán Việt (data-vi-data) là cách đọc Hán Việt, SPEC mục 4.4 yêu cầu hiện: không tính là nội dung dịch
  const clone = main.cloneNode(true) as HTMLElement
  // data-untranslated: công thức và bảng ngữ pháp mà giáo trình chưa có bản tiếng Anh (đã ghi trong OPEN_QUESTIONS.md)
  clone.querySelectorAll('[data-vi-data], [data-untranslated]').forEach((el) => el.remove())
  const text = (clone.textContent ?? '').replace(/\[[^\]]*\]/g, '')
  const hit = text.match(VI_LETTERS)
  const at = hit ? text.indexOf(hit[0]) : -1
  expect(at < 0 ? null : JSON.stringify({ route, char: hit![0], ctx: text.slice(Math.max(0, at - 40), at + 40) })).toBeNull()
})
