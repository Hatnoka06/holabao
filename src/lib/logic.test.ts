import { expect, test } from 'vitest'
import { checkTyped, fold, numberedToMarks } from './text'
import { dayKey, newWordLimits, streak } from './progress'
import { rate, newCard } from './srs'
import { pickVoice } from './tts'

test('gõ số thành dấu thanh, đặt đúng nguyên âm', () => {
  expect(numberedToMarks('ni3 hao3')).toBe('nǐ hǎo')
  expect(numberedToMarks('xie4xie5')).toBe('xièxie')
  expect(numberedToMarks('gui4 liu2 nv3')).toBe('guì liú nǚ')
  expect(numberedToMarks('Zhong1guo2')).toBe('Zhōngguó')
})

test('chấm câu gõ: tiếng Tây Ban Nha cần đúng dấu, pinyin bỏ qua khoảng trắng', () => {
  expect(checkTyped('es', ' Adiós ', 'adiós')).toBe(true)
  expect(checkTyped('es', 'adios', 'adiós')).toBe(false)
  expect(checkTyped('zh', 'ni3hao3', 'nǐ hǎo')).toBe(true)
  expect(checkTyped('zh', 'ni2 hao3', 'nǐ hǎo')).toBe(false)
})

test('tìm kiếm bỏ dấu', () => {
  expect(fold('Xuéshēng Đại España')).toBe('xuesheng dai espana')
})

test('giới hạn từ mới theo SPEC 10.7', () => {
  expect(newWordLimits(10)).toEqual({ es: 4, zh: 3 })
  expect(newWordLimits(45)).toEqual({ es: 15, zh: 12 })
  expect(newWordLimits(60)).toEqual({ es: 20, zh: 16 })
  expect(newWordLimits(90)).toEqual({ es: 25, zh: 20 })
  expect(newWordLimits(180)).toEqual({ es: 40, zh: 30 })
})

const days = (...list: string[]) => new Set(list)
test('chuỗi ngày: hôm nay chưa đạt vẫn giữ chuỗi hôm qua', () => {
  expect(streak(days('2026-12-03', '2026-12-04'), '2026-12-05')).toBe(2)
})
test('chuỗi ngày: tối đa 2 ngày nghỉ mỗi tháng', () => {
  expect(streak(days('2026-12-01', '2026-12-04', '2026-12-05'), '2026-12-05')).toBe(3)
  expect(streak(days('2026-12-01', '2026-12-05'), '2026-12-05')).toBe(1)
})
test('khóa ngày theo giờ địa phương', () => {
  expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
})

test('FSRS: "Được" hẹn xa hơn "Quên"', () => {
  const now = new Date('2026-12-05T00:00:00Z')
  const card = newCard(now)
  expect(rate(card, 'good', now).due.getTime()).toBeGreaterThan(rate(card, 'again', now).due.getTime())
})

test('chọn giọng: đúng vùng, ưu tiên Natural rồi Google', () => {
  const voice = (name: string, lang: string) => ({ name, lang, voiceURI: name }) as SpeechSynthesisVoice
  const list = [voice('Sin-ji', 'zh-HK'), voice('Tingting', 'zh-CN'), voice('Google 普通话（中国大陆）', 'zh-CN'), voice('Xiaoxiao Online (Natural)', 'zh-CN')]
  expect(pickVoice(list, 'zh-CN')?.name).toBe('Xiaoxiao Online (Natural)')
  expect(pickVoice(list.slice(0, 3), 'zh-CN')?.name).toBe('Google 普通话（中国大陆）')
  expect(pickVoice(list.slice(0, 1), 'zh-CN')).toBeUndefined()
  expect(pickVoice(list, 'zh-CN', 'Tingting')?.name).toBe('Tingting')
})

test('gõ kèm mạo từ vẫn đúng', () => {
  expect(checkTyped('es', 'la clase', ['clase', 'la clase'])).toBe(true)
  expect(checkTyped('es', 'clase ', ['clase', 'la clase'])).toBe(true)
  expect(checkTyped('es', 'el clase', ['clase', 'la clase'])).toBe(false)
})
