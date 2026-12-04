import { beforeEach, expect, test } from 'vitest'
import { readMode, resolveTheme } from './theme'

beforeEach(() => localStorage.clear())

test('chế độ hệ thống đi theo thiết bị', () => {
  expect(resolveTheme('system', true)).toBe('dark')
  expect(resolveTheme('system', false)).toBe('light')
  expect(resolveTheme('light', true)).toBe('light')
})

test('giá trị lưu sai thì quay về hệ thống', () => {
  localStorage.setItem('holabao.theme', 'tim')
  expect(readMode()).toBe('system')
})
