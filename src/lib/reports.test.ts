import { beforeEach, expect, test } from 'vitest'
import { addReport, clearReports, removeReport, reportsText, resetReportsCache, useReports } from './reports'
import { renderHook, act } from '@testing-library/react'

beforeEach(() => {
  localStorage.clear()
  resetReportsCache()
})

test('lưu lỗi mới lên đầu, bỏ ghi chú trống, giữ sau khi tải lại', () => {
  addReport('/unit/es.a1.u01/reading', 'Đọc · Unit 1', '  Sai dấu ở câu 2  ', 1)
  addReport('/lesson/zh.hsk1.u01', 'Từ vựng', '   ', 2)
  addReport('/lesson/zh.hsk1.u01', 'Từ vựng', 'Pinyin của 你 sai', 3)
  resetReportsCache()
  const { result } = renderHook(() => useReports())
  expect(result.current.map((r) => r.note)).toEqual(['Pinyin của 你 sai', 'Sai dấu ở câu 2'])
})

test('xóa từng lỗi, xóa hết, và gộp thành chữ để gửi', () => {
  addReport('/a', 'A', 'một', 1)
  addReport('/b', 'B', 'hai\nba', 2)
  const { result } = renderHook(() => useReports())
  expect(reportsText(result.current)).toBe('- [B] /b\n  hai\n  ba\n- [A] /a\n  một')
  act(() => removeReport(result.current[0].id))
  expect(result.current.map((r) => r.note)).toEqual(['một'])
  act(() => clearReports())
  expect(result.current).toEqual([])
})
