import type { Lang } from '../i18n'

// Chữ chỉ tiếng Việt mới có: không có trong pinyin (ā á ǎ à, ü) hay tiếng Tây Ban Nha (á é í ó ú ñ ü)
const VI_ONLY = /[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđơư]/i
export const hasVietnamese = (text: string) => VI_ONLY.test(text)

// Tiêu đề cột bảng không có dạng "vi / en"
const HEADS: Record<string, string> = { 'Ngôi': 'Person', 'Đại từ': 'Pronoun', 'Động từ': 'Verb', 'Câu': 'Sentence', 'Khẳng định': 'Affirmative', 'Phủ định': 'Negative' }

/** Nhãn dạng "Tiếng Việt / English" (dữ liệu nội dung): hiện phần theo ngôn ngữ app */
export function pickSlash(label: string, lang: Lang): string {
  if (lang === 'en' && HEADS[label]) return HEADS[label]
  const parts = label.split(' / ')
  if (parts.length !== 2) return label
  const picked = lang === 'en' ? parts[1] : parts[0]
  return lang === 'en' && hasVietnamese(picked) ? label : picked
}

// Thuật ngữ trong công thức ngữ pháp (dữ liệu chỉ có tiếng Việt). Dịch khi app là tiếng Anh.
const TERMS: [string, string][] = [
  ['Chủ ngữ', 'Subject'],
  ['Danh từ', 'Noun'],
  ['động từ', 'verb'],
  ['tính từ', 'adjective'],
  ['trạng từ', 'adverb'],
  ['thời gian', 'time'],
  ['phương tiện', 'means of transport'],
  ['nơi chốn', 'place'],
  ['tân ngữ', 'object'],
  ['Động từ', 'Verb'],
  ['Tính từ', 'Adjective'],
  ['Người', 'Person'],
  ['Câu kể', 'Statement'],
  ['Câu hỏi', 'Question'],
]

/** Công thức hiển thị: giao diện tiếng Anh dùng patternEn của giáo trình nếu có, không thì tự dịch (dịch được trọn câu mới dùng) */
export function formulaFor(point: { pattern: string; patternEn?: string }, lang: Lang): string {
  return lang === 'en' && point.patternEn ? point.patternEn : localizeFormula(point.pattern, lang)
}

/** Ô trong bảng: giao diện tiếng Anh dùng rowsEn của giáo trình nếu có */
export function tableRows<T extends { rows: string[][]; rowsEn?: string[][] }>(table: T, lang: Lang): string[][] {
  return lang === 'en' && table.rowsEn ? table.rowsEn : table.rows
}

/** Câu sai, câu đúng trong "Lỗi hay gặp": giao diện tiếng Anh dùng wrongEn, rightEn nếu có */
export function mistakeLine(m: { wrong: string; right: string; wrongEn?: string; rightEn?: string }, key: 'wrong' | 'right', lang: Lang): string {
  const en = key === 'wrong' ? m.wrongEn : m.rightEn
  return lang === 'en' && en ? en : m[key]
}

/** Tiêu đề cột: giao diện tiếng Anh dùng headEn của giáo trình nếu có */
export function headLabel(table: { head: string[]; headEn?: string[] }, i: number, lang: Lang): string {
  return lang === 'en' && table.headEn?.[i] ? table.headEn[i] : pickSlash(table.head[i], lang)
}

/**
 * Công thức theo ngôn ngữ app; tiếng Việt giữ nguyên.
 * Chỉ dùng bản dịch khi dịch được trọn câu: dịch dở sẽ trộn hai thứ tiếng, khó đọc hơn để nguyên.
 */
export function localizeFormula(pattern: string, lang: Lang): string {
  if (lang === 'vi') return pattern
  const out = TERMS.reduce((text, [vi, en]) => text.replaceAll(vi, en), pattern)
  return hasVietnamese(out) ? pattern : out
}
