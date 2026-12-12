/**
 * Tách mỗi Unit thành hai phần (dùng lúc build, trong vite.config.ts):
 * - core: nhẹ, tải ngay khi mở app (từ, nghĩa, phiên âm, tên bài ngữ pháp/bài đọc);
 * - detail: nặng, tải ngầm theo cấp (câu ví dụ, chia động từ, nội dung ngữ pháp, bài đọc).
 * Trước khi detail về, các mảng nặng là mảng rỗng nên không trang nào bị lỗi; trang cần chúng thì chờ (ContentGate).
 */
type Json = Record<string, unknown>

export type Detail = {
  words: Record<string, { examples?: unknown; conjugation?: unknown }>
  grammar: Json[]
  readings: Json[]
}

export function splitUnit(unit: Json): { core: Json; detail: Detail } {
  const words = (unit.words as Json[]) ?? []
  const grammar = (unit.grammar as Json[]) ?? []
  const readings = (unit.readings as Json[]) ?? []
  const detail: Detail = { words: {}, grammar, readings }
  const core: Json = {
    ...unit,
    words: words.map((w) => {
      const { examples, conjugation, ...rest } = w
      detail.words[w.id as string] = conjugation ? { examples, conjugation } : { examples }
      return { ...rest, examples: [] }
    }),
    // Giữ tên và công thức để đếm và hiện danh sách; nội dung về sau
    grammar: grammar.map((g) => ({ id: g.id, title: g.title, pattern: g.pattern, ...(g.patternEn ? { patternEn: g.patternEn } : {}), explain: { vi: '', en: '' }, examples: [], exercises: [], needsReview: g.needsReview })),
    readings: readings.map((r) => ({ id: r.id, title: r.title, lines: [], questions: [], needsReview: r.needsReview })),
  }
  return { core, detail }
}
