import { expect, test } from 'vitest'
import { buildPlan, headerMood, weekOf } from './plan'

const base = { lang: 'zh' as const, due: 0, reviewedToday: 0, newToday: 0, limit: 3, unitId: 'zh.hsk1.u01', unitTotal: 23, unitLearned: 0 }

test('có thẻ đến hạn thì ôn trước, rồi học từ mới', () => {
  const plan = buildPlan({ ...base, due: 12 })
  expect(plan.map((p) => [p.id, p.done, p.minutes])).toEqual([['review', false, 3], ['new', false, 3]])
  expect(plan[0].to).toBe('/review')
  expect(plan[1].to).toBe('/lesson/zh.hsk1.u01')
})

test('bài tự đánh dấu xong khi hoàn thành', () => {
  const plan = buildPlan({ ...base, reviewedToday: 5, newToday: 3, unitLearned: 3 })
  expect(plan.map((p) => p.done)).toEqual([true, true])
})

test('chưa từng ôn và không có thẻ thì không bịa ra mục ôn', () => {
  expect(buildPlan(base).map((p) => p.id)).toEqual(['new'])
})

test('linh vật lo lắng khi còn dưới 3 giờ là mất chuỗi', () => {
  expect(headerMood(21, false, 4)).toBe('worried')
  expect(headerMood(20, false, 4)).toBe('hello')
  expect(headerMood(23, true, 4)).toBe('hello')
  expect(headerMood(23, false, 0)).toBe('hello')
})

test('tuần bắt đầu từ thứ Hai', () => {
  expect(weekOf('2026-12-05')).toEqual(['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'])
  expect(weekOf('2026-12-06')[6]).toBe('2026-12-06')
})

test('mỗi kỹ năng của Unit là một mục, xong thì tự đánh dấu', () => {
  const plan = buildPlan({ ...base, doneSkills: new Set(['grammar']) , skills: ['grammar', 'reading'] })
  expect(plan.slice(1).map((p) => [p.id, p.done, p.to])).toEqual([
    ['grammar', true, '/unit/zh.hsk1.u01/grammar'],
    ['reading', false, '/unit/zh.hsk1.u01/reading'],
  ])
})
