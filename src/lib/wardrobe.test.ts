import { expect, test } from 'vitest'
import { BACKDROPS, lookSvg, pickBackdrop, pickLook, readChoice, WARDROBE } from './wardrobe'

const at = (iso: string) => new Date(iso)

test('tình huống thắng mọi lựa chọn: thi đeo băng đô, đỗ đội mũ tốt nghiệp, ngủ đội mũ ngủ', () => {
  const choice = { bao: 'chef' as const, churro: 'cap' as const, stage: 'auto' as const }
  expect(pickLook('bao', { situation: 'exam', choice }).extra).toBe('headband')
  expect(pickLook('churro', { situation: 'pass', choice }).hat).toBe('grad')
  expect(pickLook('bao', { mood: 'sleep', choice }).hat).toBe('nightcap')
  expect(pickLook('bao', { choice, now: at('2026-12-20T10:00') }).hat).toBe('chef')
})

test('tự chọn: cuối tháng 12 đội mũ Noel, ngày thường chỉ mặc đồ đã mở', () => {
  expect(pickLook('bao', { now: at('2026-12-24T10:00') }).hat).toBe('santa')
  for (let d = 1; d <= 28; d++) {
    const look = pickLook('churro', { now: at(`2026-03-${String(d).padStart(2, '0')}T10:00`), days: 0 })
    const id = look.hat ?? look.extra
    expect(WARDROBE.churro.find((i) => i.id === id)?.days).toBe(0)
  }
})

test('đồ vẽ thêm nằm trong nhóm m-wear; nhắm mắt ngủ thì không đeo kính', () => {
  expect(lookSvg('bao', { hat: 'chef', prop: 'book' }, 'happy')).toMatch(/^<g class="m-wear">.*m-prop-book/)
  expect(lookSvg('churro', { extra: 'glasses' }, 'sleep')).toBe('')
  for (const who of ['bao', 'churro'] as const)
    for (const item of WARDROBE[who]) expect(lookSvg(who, item.slot === 'hat' ? { hat: item.id } : { extra: item.id }, 'hello')).toContain('var(--c-outline)')
})

test('phông nền theo giờ, lựa chọn của bạn được ưu tiên; dữ liệu hỏng thì về mặc định', () => {
  expect(pickBackdrop(at('2026-05-01T23:00'))).toBe('night')
  expect(pickBackdrop(at('2026-05-01T18:30'))).toBe('sunset')
  expect(pickBackdrop(at('2026-05-01T07:00'))).toBe('morning')
  expect(pickBackdrop(at('2026-05-01T23:00'), { bao: 'auto', churro: 'auto', stage: 'beach' })).toBe('beach')
  expect(readChoice('{oops')).toEqual({ bao: 'auto', churro: 'auto', stage: 'auto' })
  expect(BACKDROPS.length).toBeGreaterThanOrEqual(8)
})
