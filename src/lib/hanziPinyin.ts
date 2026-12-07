/** Tra pinyin (và cấp HSK) của chữ Hán bằng chính từ điển trong app: ghép từ dài nhất khớp được */
import { entries } from '../content'

type Hit = { pinyin: string; level: number }
let table: Map<string, Hit> | undefined
let longest = 1

function build() {
  table = new Map()
  for (const e of entries) {
    if (e.lang !== 'zh' || !('pinyin' in e.word)) continue
    const level = Number(e.levelLabel.replace(/\D/g, '')) || 1
    const old = table.get(e.display)
    // Cùng chữ ở nhiều cấp: lấy cấp thấp nhất (lúc mới gặp)
    if (!old || level < old.level) table.set(e.display, { pinyin: e.word.pinyin, level })
    longest = Math.max(longest, [...e.display].length)
  }
  return table
}

const isHan = (ch: string) => /\p{Script=Han}/u.test(ch)

/** null nếu chuỗi không có chữ Hán; không tra được chữ nào thì bỏ qua chữ đó */
export function hanziPinyin(text: string): Hit | null {
  if (![...text].some(isHan)) return null
  const map = table ?? build()
  const chars = [...text]
  const parts: string[] = []
  let level = 1
  for (let i = 0; i < chars.length; ) {
    if (!isHan(chars[i])) {
      i++
      continue
    }
    let n = Math.min(longest, chars.length - i)
    for (; n > 0; n--) {
      const hit = map.get(chars.slice(i, i + n).join(''))
      if (hit) {
        parts.push(hit.pinyin)
        level = Math.max(level, hit.level)
        break
      }
    }
    i += Math.max(n, 1)
  }
  return parts.length ? { pinyin: parts.join(' '), level } : null
}
