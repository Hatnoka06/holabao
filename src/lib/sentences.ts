const PUNCT = /[.,!?;:¿¡。，！？、“”"]/g

/** Cắt câu thành ô chữ: ES theo khoảng trắng, ZH theo từ đã học (ghép dài nhất trước) */
export function tokens(lang: 'es' | 'zh', text: string, words: Set<string> = new Set()): string[] {
  if (lang === 'es') return text.replace(PUNCT, '').split(/\s+/).filter(Boolean)
  const chars = [...text.replace(PUNCT, '').replace(/\s/g, '')]
  const out: string[] = []
  for (let i = 0; i < chars.length; ) {
    let length = chars.length - i
    while (length > 1 && !words.has(chars.slice(i, i + length).join(''))) length--
    out.push(chars.slice(i, i + length).join(''))
    i += length
  }
  return out
}

export const sameSentence = (lang: 'es' | 'zh', chosen: string[], text: string) => {
  const join = (s: string) => s.replace(PUNCT, '').replace(/\s/g, '').toLowerCase()
  return join(chosen.join(lang === 'es' ? ' ' : '')) === join(text)
}
