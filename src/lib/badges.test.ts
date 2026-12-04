// @vitest-environment node
import { expect, test } from 'vitest'
import { badges } from './badges'

test('huy hiệu theo mốc chuỗi và số từ (SPEC 5.4)', () => {
  const got = badges(8, 120).filter((b) => b.earned).map((b) => `${b.kind}${b.goal}`)
  expect(got).toEqual(['streak7', 'words100'])
  expect(badges(0, 0)).toHaveLength(6)
  expect(badges(0, 0).some((b) => b.earned)).toBe(false)
})
