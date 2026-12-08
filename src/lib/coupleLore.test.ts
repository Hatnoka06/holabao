import { beforeEach, expect, test } from 'vitest'
import { ASK, bondPoints, countChat, holidayScene, levelOf, LEVELS, PROFILES, savedChats, STORY, weekdayBeat } from './coupleLore'

beforeEach(() => localStorage.clear())
const text = (x: unknown) => JSON.stringify(x)

test('độ thân: lên mức theo điểm, mỗi mức mở một chương', () => {
  expect(levelOf(0).level.name.vi).toBe('Mới quen')
  expect(levelOf(bondPoints(4, 0)).level.name.vi).toBe('Bạn học')
  expect(levelOf(100).next).toBeUndefined()
  expect(STORY.map((c) => c.level)).toEqual(LEVELS.map((_, i) => i))
})

test('trò chuyện chỉ được cộng điểm 5 lần mỗi ngày', () => {
  for (let i = 0; i < 8; i++) countChat('2026-12-09')
  expect(savedChats()).toBe(5)
  countChat('2026-12-10')
  expect(savedChats()).toBe(6)
})

test('ngày lễ: Tết âm lịch, Trung thu, Giáng sinh, sinh nhật Bao; ngày thường thì không', () => {
  expect(text(holidayScene(new Date('2027-02-06T09:00')))).toContain('新年快乐')
  expect(text(holidayScene(new Date('2027-09-15T20:00')))).toContain('中秋快乐')
  expect(text(holidayScene(new Date('2026-12-24T20:00'), 'Khánh'))).toContain('Quà cho Khánh')
  expect(text(holidayScene(new Date('2027-03-12T09:00')))).toContain('sinh nhật Bao')
  expect(holidayScene(new Date('2027-05-19T09:00'))).toBeNull()
  expect(text(weekdayBeat(new Date('2026-12-07T09:00')))).toContain('Thứ Hai')
})

test('hồ sơ và câu hỏi đủ hai thứ tiếng; Bao là con gái, Churro là con trai', () => {
  for (const p of PROFILES) for (const r of p.rows) expect(r.value.vi && r.value.en).toBeTruthy()
  expect(text(PROFILES[0])).toContain('con gái')
  expect(text(PROFILES[1])).toContain('con trai')
  expect(ASK.bao.length).toBeGreaterThanOrEqual(5)
  expect(ASK.churro.length).toBeGreaterThanOrEqual(5)
})
