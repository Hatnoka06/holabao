const MARKS: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }

/** ni3 → nǐ. Quy tắc đặt dấu: a, e trước; "ou" đặt trên o; còn lại đặt trên nguyên âm cuối */
export function numberedToMarks(input: string): string {
  return input.replace(/([a-zA-ZüÜ:]+?)([1-5])/g, (_, raw: string, digit: string) => {
    const syllable = raw.replace(/v|u:/g, 'ü')
    const tone = Number(digit)
    if (tone === 5) return syllable
    const lower = syllable.toLowerCase()
    let index = lower.search(/[ae]/)
    if (index < 0) index = lower.indexOf('ou')
    if (index < 0) index = Math.max(...[...'iouü'].map((v) => lower.lastIndexOf(v)))
    if (index < 0) return syllable
    const mark = MARKS[lower[index]][tone - 1]
    const cased = syllable[index] === lower[index] ? mark : mark.toUpperCase()
    return syllable.slice(0, index) + cased + syllable.slice(index + 1)
  })
}

const tidy = (s: string) => s.normalize('NFC').toLowerCase().replace(/[¿?¡!.,'’]/g, '').trim().replace(/\s+/g, ' ')

/** answer có thể là nhiều cách viết đúng (vd. "clase" và "la clase") */
export function checkTyped(lang: 'es' | 'zh', typed: string, answer: string | string[]): boolean {
  if (Array.isArray(answer)) return answer.some((one) => checkTyped(lang, typed, one))
  if (lang === 'es') return tidy(typed) === tidy(answer)
  const compact = (s: string) => tidy(numberedToMarks(s)).replace(/\s/g, '')
  return compact(typed) === compact(answer)
}

/** Bỏ dấu để tìm kiếm (VI, ES, pinyin) */
export function fold(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
}
