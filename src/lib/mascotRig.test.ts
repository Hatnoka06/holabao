import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { rigMascot } from './mascotRig'

const dir = 'public/brand/mascots'
const load = (name: string) => readFileSync(`${dir}/${name}.svg`, 'utf8').replace(/>\s+</g, '><').replace(/<title>.*?<\/title>/g, '')
const count = (s: string, cls: string) => s.split(`class="${cls}"`).length - 1

test('Bao chào: hai mắt, hai má, một tay vẫy, có bóng và thân', () => {
  const s = rigMascot(load('bao-hello'), 'bao-hello')
  expect(count(s, 'm-eye')).toBe(2)
  expect(count(s, 'm-cheek')).toBe(2)
  expect(s).toContain('m-arm m-arm-l" style="transform-origin:16px 70px"')
  expect(s).toContain('data-mood="hello"')
  expect(count(s, 'm-shadow')).toBe(1)
})

test('mọi hình linh vật vẫn giữ đủ nét vẽ gốc', () => {
  for (const file of readdirSync(dir)) {
    const name = file.replace('.svg', '')
    const raw = load(name)
    const s = rigMascot(raw, name)
    const shapes = (x: string) => (x.match(/<(path|circle|ellipse|rect|text)\b/g) ?? []).length
    expect(shapes(s), name).toBe(shapes(raw) + 1)
  }
})

test('nhận đúng đồ trang trí theo tâm trạng', () => {
  expect(count(rigMascot(load('bao-sleep'), 'bao-sleep'), 'm-z')).toBe(2)
  expect(count(rigMascot(load('churro-sad'), 'churro-sad'), 'm-tear')).toBe(1)
  expect(count(rigMascot(load('bao-love'), 'bao-love'), 'm-heart')).toBe(4)
  expect(count(rigMascot(load('bao-surprised'), 'bao-surprised'), 'm-eye')).toBe(2)
  expect(count(rigMascot(load('churro-celebrate'), 'churro-celebrate'), 'm-arm m-arm-l')).toBe(1)
})
