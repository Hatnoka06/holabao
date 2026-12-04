import type { Entry } from '../content'

/** Từ cho Kiểm tra nhanh: lỗi sai, hoặc từ đã học, thiếu thì lấy từ của Unit đang học */
export function quizWords(entries: Entry[], lang: 'es' | 'zh', opts: { mode: 'all' | 'mistakes'; learned: Set<string>; mistakes: Set<string>; unitId?: string }): Entry[] {
  const own = entries.filter((e) => e.lang === lang)
  if (opts.mode === 'mistakes') return own.filter((e) => opts.mistakes.has(e.id))
  const learned = own.filter((e) => opts.learned.has(e.id))
  return learned.length >= 4 ? learned : own.filter((e) => e.unitId === opts.unitId)
}
