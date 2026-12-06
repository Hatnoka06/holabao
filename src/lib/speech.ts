import { fold } from './text'

/** Một đơn vị để so: từ (tiếng TBN) hoặc chữ Hán; `ok` là đã nói đúng */
export type Spoken = { text: string; ok: boolean }
export type SpeechCheck = { score: number; parts: Spoken[] }

const MARKS = /[.,;:!?¡¿"'«»()\-–—。，！？、；：“”‘’…]/g

/** Cắt câu thành đơn vị so sánh: tiếng Trung theo chữ, tiếng TBN theo từ, bỏ dấu câu */
export function units(lang: 'es' | 'zh', text: string): string[] {
  const clean = text.replace(MARKS, ' ')
  return lang === 'zh' ? [...clean.replace(/\s+/g, '')] : clean.split(/\s+/).filter(Boolean)
}

const same = (lang: 'es' | 'zh', a: string, b: string) => (lang === 'zh' ? a === b : fold(a) === fold(b))

/**
 * So câu mẫu với câu máy nghe được (dãy con chung dài nhất), để biết phần nào nói chưa rõ.
 * Điểm là tỷ lệ đơn vị của câu mẫu được nghe ra, trừ bớt nếu nói thừa nhiều.
 */
export function compareSpeech(lang: 'es' | 'zh', target: string, heard: string): SpeechCheck {
  const a = units(lang, target)
  const b = units(lang, heard)
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      table[i][j] = same(lang, a[i], b[j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
  const ok = new Array<boolean>(a.length).fill(false)
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (same(lang, a[i], b[j])) {
      ok[i] = true
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) i++
    else j++
  }
  const right = ok.filter(Boolean).length
  const extra = Math.max(0, b.length - right - Math.floor(a.length / 4))
  const score = a.length ? Math.max(0, Math.round((100 * (right - extra / 2)) / a.length)) : 0
  return { score, parts: a.map((text, i) => ({ text, ok: ok[i] })) }
}

/** Câu luyện nói: ngắn vừa đủ để nhại (3 đến 14 đơn vị), không trùng */
export function speakingLines<T extends { text: string }>(lang: 'es' | 'zh', lines: T[], count = 8): T[] {
  const fit = lines.filter((l) => {
    const n = units(lang, l.text).length
    return lang === 'zh' ? n >= 3 && n <= 16 : n >= 3 && n <= 12
  })
  return [...new Map(fit.map((l) => [l.text, l])).values()].slice(0, count)
}
