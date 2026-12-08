/**
 * Chấm câu gõ chữ thành ba mức: đúng, gần đúng, sai, kèm lời giải thích ngắn.
 * Gần đúng (vẫn tính điểm): chỉ thiếu/sai dấu, gõ nhầm một hai chữ, pinyin thiếu dấu thanh.
 * Sai nhưng nói rõ chỗ sai: sai mạo từ (giống), pinyin đúng âm sai thanh.
 */
import { checkTyped, fold, numberedToMarks } from './text'

export type Verdict = 'right' | 'almost' | 'wrong'
type Both = { vi: string; en: string }
export type Graded = { verdict: Verdict; note?: Both }

const tidy = (s: string) => s.normalize('NFC').toLowerCase().replace(/[¿?¡!.,'’]/g, '').trim().replace(/\s+/g, ' ')

/** Số phép sửa (thêm, bớt, đổi một chữ) để biến a thành b */
export function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const keep = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = keep
    }
  }
  return row[b.length]
}

/** Cho phép bao nhiêu lỗi gõ theo độ dài */
const slack = (len: number) => (len >= 9 ? 2 : len >= 4 ? 1 : 0)

/** Các từ khác nhau chỉ vì dấu: "esta → está" */
function accentDiffs(typed: string, answer: string): string[] {
  const a = tidy(typed).split(' ')
  const b = tidy(answer).split(' ')
  return b.flatMap((w, i) => (a[i] !== undefined && a[i] !== w && fold(a[i]) === fold(w) ? [`${a[i]} → ${w}`] : []))
}

const ARTICLES = /^(el|la|los|las|un|una|unos|unas) /

export function gradeTyped(lang: 'es' | 'zh', typed: string, accepted: string[], article?: string): Graded {
  if (checkTyped(lang, typed, accepted)) return { verdict: 'right' }
  const main = accepted[accepted.length - 1]
  if (lang === 'zh') return gradePinyin(typed, accepted[0])

  const t = tidy(typed)
  for (const answer of accepted) {
    const a = tidy(answer)
    if (fold(t) === fold(a)) {
      const diffs = accentDiffs(t, a)
      const enye = /ñ/.test(a) && !/ñ/.test(t)
      return {
        verdict: 'almost',
        note: {
          vi: `Chỉ sai dấu: ${diffs.join(', ')}.${enye ? ' Chú ý ñ khác n: năm là año, không phải ano.' : ' Dấu cho biết âm nhấn, nên nhớ viết đủ.'}`,
          en: `Only the accents: ${diffs.join(', ')}.${enye ? ' Note ñ is not n.' : ' Accents mark the stress, so keep them.'}`,
        },
      }
    }
  }
  // đúng từ, sai mạo từ: sai giống
  const word = tidy(main).replace(ARTICLES, '')
  if (article && ARTICLES.test(t) && fold(t.replace(ARTICLES, '')) === fold(word)) {
    const used = t.split(' ')[0]
    return {
      verdict: 'wrong',
      note: {
        vi: `Đúng từ nhưng sai mạo từ: bạn viết "${used}", còn "${word}" là ${['el', 'los', 'un', 'unos'].includes(article) ? 'giống đực' : 'giống cái'} nên dùng "${article} ${word}".`,
        en: `Right word, wrong article: "${word}" is ${['el', 'los', 'un', 'unos'].includes(article) ? 'masculine' : 'feminine'}, so it's "${article} ${word}".`,
      },
    }
  }
  for (const answer of accepted) {
    const a = fold(tidy(answer))
    const d = distance(fold(t), a)
    if (d > 0 && d <= slack(a.length)) {
      return {
        verdict: 'almost',
        note: { vi: `Gần đúng, có lỗi chính tả: bạn gõ "${typed.trim()}", đúng là "${answer}".`, en: `Almost, a spelling slip: you typed "${typed.trim()}", it's "${answer}".` },
      }
    }
  }
  return { verdict: 'wrong', note: { vi: `Bạn gõ "${typed.trim()}", đáp án là "${main}".`, en: `You typed "${typed.trim()}", the answer is "${main}".` } }
}

const hasTone = (s: string) => /[1-4]/.test(s) || /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(s.normalize('NFC'))

function gradePinyin(typed: string, answer: string): Graded {
  const marks = numberedToMarks(typed)
  const compact = (s: string) => tidy(s).replace(/\s/g, '').replace(/ü/g, 'v')
  const bare = (s: string) => fold(compact(s)).replace(/[1-5]/g, '')
  if (bare(marks) === bare(answer)) {
    if (!hasTone(typed))
      return {
        verdict: 'almost',
        note: { vi: `Đúng âm nhưng chưa có dấu thanh. Viết đủ: ${answer} (có thể gõ số: ni3 hao3).`, en: `Right sounds, no tones yet. Full form: ${answer} (you can type numbers: ni3 hao3).` },
      }
    return {
      verdict: 'wrong',
      note: { vi: `Đúng âm nhưng sai thanh điệu: bạn viết ${marks.trim()}, đúng là ${answer}. Trong tiếng Trung đổi thanh là đổi nghĩa.`, en: `Right sounds, wrong tones: you wrote ${marks.trim()}, it's ${answer}. A different tone is a different word.` },
    }
  }
  const d = distance(compact(marks), compact(answer))
  if (d > 0 && d <= slack(compact(answer).length))
    return { verdict: 'almost', note: { vi: `Gần đúng, gõ nhầm một chữ: bạn viết ${marks.trim()}, đúng là ${answer}.`, en: `Almost, one slip: you wrote ${marks.trim()}, it's ${answer}.` } }
  return { verdict: 'wrong', note: { vi: `Bạn viết ${marks.trim()}, đáp án là ${answer}.`, en: `You wrote ${marks.trim()}, the answer is ${answer}.` } }
}
