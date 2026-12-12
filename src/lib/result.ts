import type { Key } from '../i18n'

export type ResultView = { tier: 'low' | 'mid' | 'high'; title: Key; note: Key; mistakes: boolean; stage: 'auto' | 'party' }

/**
 * Màn kết quả theo điểm: dưới 50% động viên và gợi ý ôn từ sai, 50–79% khen vừa, từ 80% ăn mừng.
 * Bài kiểm tra (`pass`) giữ tiêu đề đạt / chưa đạt vì nó báo Unit sau đã mở hay chưa.
 */
export function resultView(right: number, total: number, pass?: number): ResultView {
  const ratio = total ? right / total : 1
  const tier = ratio < 0.5 ? 'low' : ratio < 0.8 ? 'mid' : 'high'
  const own = tier === 'low' ? 'resultLow' : tier === 'mid' ? 'resultMid' : 'resultHigh'
  const title: Key = pass === undefined ? own : ratio >= pass ? 'testPassed' : 'testFailed'
  return { tier, title, note: `${own}Note` as Key, mistakes: right < total, stage: tier === 'high' ? 'party' : 'auto' }
}
