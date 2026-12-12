import 'fake-indexeddb/auto'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { units } from './content'
import { db, finishSkill } from './lib/db'

// jsdom không vẽ được nét chữ
vi.mock('hanzi-writer', () => ({
  default: { create: () => ({ loopCharacterAnimation() {}, animateCharacter() {}, quiz() {}, cancelQuiz() {}, pauseAnimation() {} }) },
}))

beforeEach(async () => {
  localStorage.clear()
  await Promise.all(db.tables.map((t) => t.clear()))
  // Đa số bài thử giả định đã xong phần nhập môn tiếng Trung
  await finishSkill('zh.pinyin', 'intro')
  await finishSkill('zh.hanzi', 'intro')
  await finishSkill('es.sounds', 'intro')
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
})
afterEach(cleanup)

// Các màn tải sau (lazy): chờ tiêu đề trang hiện ra
const open = async (path: string) => {
  const view = render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  await screen.findByRole('heading', { level: 1 })
  return view
}

test('cả hai Unit đều có ngữ pháp và bài đọc', async () => {
  for (const unit of units) {
    expect(unit.grammar.length).toBeGreaterThan(2)
    expect(unit.readings.length).toBeGreaterThan(0)
  }
})

test('ngữ pháp: xem bài giảng rồi trả lời câu điền chỗ trống', async () => {
  await open('/unit/zh.hsk1.u01/grammar')
  expect(screen.getByText('Chủ ngữ + 是 + Danh từ')).toBeTruthy()
  fireEvent.click(screen.getAllByRole('button', { name: 'Luyện tập' })[0])
  // Thứ tự câu ngẫu nhiên: trả lời đúng câu đang hiện
  const items = units.find((u) => u.id === 'zh.hsk1.u01')!.grammar.flatMap((g) => g.exercises)
  for (let i = 0; i < items.length; i++) {
    const sentence = document.querySelector('p.text-2xl')?.textContent?.replace(/\u00a0/g, '')
    const found = items.find((e) => e.type === 'cloze' && e.before + e.after === sentence)
    if (found?.type === 'cloze') {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${found.answer}(?!\\p{Script=Han})`, 'u') }))
      expect(screen.getByText('Đúng rồi!')).toBeTruthy()
      return
    }
    fireEvent.click(screen.getByRole('button', { name: 'Làm mới' }))
    i = Math.min(i, items.length - 2)
  }
})

test('nút Làm mới đưa bài luyện về câu đầu', async () => {
  await open('/unit/zh.hsk1.u01/listening')
  const bar = () => screen.getByRole('progressbar').getAttribute('aria-valuenow')
  fireEvent.click(document.querySelector<HTMLButtonElement>('[data-key="1"]')!)
  fireEvent.click(document.querySelector<HTMLButtonElement>('[data-enter]')!)
  expect(bar()).toBe('1')
  fireEvent.click(screen.getByRole('button', { name: 'Làm mới' }))
  expect(bar()).toBe('0')
  expect(document.querySelector<HTMLButtonElement>('[data-key="1"]')!.disabled).toBe(false)
})

test('đọc: chạm từ thì hiện nghĩa, bản dịch mặc định ẩn', async () => {
  await open('/unit/es.a1.u01/reading')
  expect(screen.queryByText('Xin chào, tôi tên là Lan.')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Bản dịch' }))
  expect(screen.getByText('Xin chào, tôi tên là Lan.')).toBeTruthy()
  fireEvent.click(screen.getAllByRole('button', { name: 'estudiante' })[0])
  expect(screen.getByRole('status').textContent).toContain('estudiante')
})

test('viết: tiếng Trung có ô viết nét, đổi chế độ được; tiếng TBN chép chính tả', async () => {
  await open('/unit/zh.hsk1.u01/writing')
  expect(screen.getByRole('img', { name: 'Viết: 你' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Tự viết' }))
  expect(screen.getByRole('button', { name: 'Tự viết' }).getAttribute('aria-pressed')).toBe('true')
  cleanup()
  await open('/unit/es.a1.u01/writing')
  expect(screen.getByLabelText('Nghe và chép lại')).toBeTruthy()
})

test('đường dẫn kỹ năng sai thì về Lộ trình', async () => {
  await open('/unit/es.a1.u01/khong-co')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Lộ trình')
})

test('từ điển lọc theo thứ tiếng, yêu thích được lưu lại', async () => {
  await open('/dictionary')
  fireEvent.change(screen.getByRole('combobox', { name: 'Mọi thứ tiếng' }), { target: { value: 'es' } })
  expect(screen.queryByText('你好')).toBeNull()
  fireEvent.click(screen.getAllByRole('button', { name: 'Thêm yêu thích', hidden: true })[0])
  // Lưu qua IndexedDB rồi mới vẽ lại: khi cả bộ test chạy song song có lúc quá 1 giây mặc định
  expect(await screen.findByRole('button', { name: 'Bỏ yêu thích', hidden: true }, { timeout: 5000 })).toBeTruthy()
  fireEvent.change(screen.getByRole('combobox', { name: 'Mọi trạng thái' }), { target: { value: 'favorite' } })
  expect(await screen.findByText('1 kết quả', {}, { timeout: 5000 })).toBeTruthy()
})

test('lộ trình: năm kỹ năng của Unit đều bấm được; Hôm nay có đủ mục luyện', async () => {
  await open('/path')
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
  for (const skill of ['grammar', 'reading', 'writing', 'listening']) expect(hrefs).toContain(`/unit/zh.hsk1.u01/${skill}`)
  cleanup()
  await open('/')
  await screen.findByText('Kế hoạch hôm nay')
  expect(screen.getAllByRole('link').map((a) => a.getAttribute('href'))).toContain('/unit/zh.hsk1.u01/grammar')
})

test('bài đọc tiếng Trung giữ nguyên dấu câu', async () => {
  await open('/unit/zh.hsk1.u01/reading')
  const text = [...document.querySelectorAll('p[lang="zh-CN"]')].map((p) => p.textContent).join('')
  expect(text).toContain('你好！')
  expect(text).toContain('我是学生。')
})

test('kiểm tra cuối Unit: có lời dặn 80%, bấm bắt đầu thì hiện câu 1/12', async () => {
  await open('/unit/es.a1.u01/test')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Kiểm tra cuối Unit')
  expect(screen.getByText(/80%/)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu kiểm tra' }))
  expect(screen.getByRole('progressbar').getAttribute('aria-valuemax')).toBe('12')
})

test('HSK 1 khóa đến khi đạt Pinyin và Hán tự nhập môn', async () => {
  await db.attempts.clear()
  await open('/unit/zh.hsk1.u01/grammar')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Đang khóa')
  cleanup()
  await open('/intro/pinyin')
  for (const name of ['Thanh điệu', 'Phụ âm đầu', 'Vần', 'Biến điệu']) expect(screen.getByRole('heading', { name })).toBeTruthy()
  await finishSkill('zh.pinyin', 'intro')
  expect(await screen.findByText('Đã xong')).toBeTruthy()
  cleanup()
  await open('/intro/hanzi')
  for (const name of ['Nét cơ bản', 'Quy tắc thứ tự nét', 'Bộ thủ thường gặp']) expect(screen.getByRole('heading', { name })).toBeTruthy()
  await finishSkill('zh.hanzi', 'intro')
  expect(await screen.findByText('Đã xong')).toBeTruthy()
  cleanup()
  await open('/unit/zh.hsk1.u01/grammar')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Ngữ pháp')
})

test('luyện nghe Pinyin: 14 câu, có nút nghe', async () => {
  await open('/intro/pinyin')
  fireEvent.click(screen.getByRole('button', { name: 'Kiểm tra nhanh phần này' }))
  expect(screen.getByRole('progressbar').getAttribute('aria-valuemax')).toBe('14')
  expect(screen.getByRole('button', { name: 'Nghe' })).toBeTruthy()
})
