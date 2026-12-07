import { expect, test } from 'vitest'
import { mergePrefs } from './prefs'

const a = { 'holabao.study': 'es' } as const
const b = { 'holabao.study': 'zh' } as const

test('máy mới lấy cài đặt của tài khoản', () => {
  expect(mergePrefs(a, null, b)).toEqual({ apply: b })
})

test('vừa đổi trên máy này thì đẩy lên', () => {
  expect(mergePrefs(a, b, b)).toEqual({ push: a })
})

test('máy này không đổi gì, máy khác đã đổi thì lấy về', () => {
  expect(mergePrefs(a, a, b)).toEqual({ apply: b })
})

test('tài khoản chưa có cài đặt thì đẩy lên, giống nhau thì thôi', () => {
  expect(mergePrefs(a, null, undefined)).toEqual({ push: a })
  expect(mergePrefs(a, a, a)).toEqual({})
})
