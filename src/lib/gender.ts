/**
 * Giống đực / giống cái của danh từ tiếng Tây Ban Nha, kèm lý do dễ hiểu cho từng từ:
 * nhìn đuôi từ để đoán, chỉ ra khi từ là ngoại lệ, và cách đổi khi nói về người.
 */
import type { EsWord } from '../content/schema'

export type Gender = 'm' | 'f'
type Both = { vi: string; en: string }

export type GenderInfo = {
  gender: Gender
  /** Dạng số nhiều kèm mạo từ, vd. "las clases" */
  plural: string
  /** Lý do ngắn: vì sao từ này đực/cái */
  reason: Both
  /** true khi từ đi ngược quy tắc đuôi (el día, la mano) */
  exception: boolean
  /** Ghi chú thêm: el agua, từ chỉ người… */
  extra?: Both
}

/** Đuôi giúp đoán giống. Thứ tự quan trọng: đuôi dài kiểm tra trước */
const ENDINGS: { end: RegExp; gender: Gender; label: string }[] = [
  { end: /(ción|sión|xión)$/, gender: 'f', label: '-ción / -sión' },
  { end: /(dad|tad|tud)$/, gender: 'f', label: '-dad / -tad / -tud' },
  { end: /umbre$/, gender: 'f', label: '-umbre' },
  { end: /(sis|itis)$/, gender: 'f', label: '-sis / -itis' },
  { end: /ie$/, gender: 'f', label: '-ie' },
  { end: /ez$/, gender: 'f', label: '-ez' },
  { end: /aje$/, gender: 'm', label: '-aje' },
  { end: /(or|ón|án|ín)$/, gender: 'm', label: '-or / -ón / -án / -ín' },
  { end: /ma$/, gender: 'm', label: '-ma' },
  { end: /o$/, gender: 'm', label: '-o' },
  { end: /a$/, gender: 'f', label: '-a' },
]

/** Phần danh từ chính: "agujero negro" → "agujero", "historial médico" → "historial" */
const head = (word: string) => word.toLowerCase().split(/\s+/)[0]

export function genderOf(word: EsWord): Gender | undefined {
  if (word.gender) return word.gender
  const h = head(word.word)
  if (h.endsWith('o')) return 'm'
  if (h.endsWith('a')) return 'f'
  if (word.article) return word.article === 'el' || word.article === 'los' ? 'm' : 'f'
  return undefined
}

const vowel = /[aeiouáéíóú]$/
/** Số nhiều: thêm -s sau nguyên âm, -es sau phụ âm, -z → -ces; bỏ dấu ở -ón, -án, -ín, -és */
export function pluralOf(word: string): string {
  const [first, ...rest] = word.split(' ')
  const w = first
  let plural: string
  const syllables = (w.match(/[aeiouáéíóúü]+/g) ?? []).length
  // từ nhiều âm tiết tận cùng -s không nhấn giữ nguyên: el lunes → los lunes, la crisis → las crisis
  if (/[eiu]s$/.test(w) && !/[áéíóú]/.test(w) && syllables > 1) plural = w
  else if (vowel.test(w)) plural = w + 's'
  else if (w.endsWith('z')) plural = w.slice(0, -1) + 'ces'
  else plural = w.replace(/ón$/, 'on').replace(/án$/, 'an').replace(/ín$/, 'in').replace(/és$/, 'es').replace(/ús$/, 'us') + 'es'
  // tính từ đi kèm (agujero negro) cũng thêm số nhiều
  const tail = rest.map((r) => (/^(de|del|a|al|el|la)$/.test(r) ? r : pluralAdj(r)))
  const stop = rest.findIndex((r) => /^(de|del|a|al)$/.test(r))
  return [plural, ...(stop < 0 ? tail : [...tail.slice(0, stop), ...rest.slice(stop)])].join(' ')
}
const pluralAdj = (w: string) => (vowel.test(w) ? w + 's' : w + 'es')

const art = (gender: Gender, plural: boolean) => (gender === 'm' ? (plural ? 'los' : 'el') : plural ? 'las' : 'la')

const G = { m: { vi: 'giống đực', en: 'masculine' }, f: { vi: 'giống cái', en: 'feminine' } }

export function genderInfo(word: EsWord): GenderInfo | undefined {
  if (word.pos !== 'noun') return undefined
  const gender = genderOf(word)
  if (!gender) return undefined
  const h = head(word.word)
  const plural = `${art(gender, true)} ${pluralOf(word.word)}`
  // -ma chỉ là gợi ý cho từ đực (el problema); la cama, la forma theo quy tắc -a thường
  const rule = ENDINGS.find((r) => r.end.test(h) && (r.label !== '-ma' || gender === 'm'))
  const g = G[gender]
  let reason: Both
  let exception = false
  if (rule && rule.gender === gender) {
    reason =
      rule.label === '-ma'
        ? { vi: `Đuôi -ma gốc Hy Lạp thường là ${g.vi} (el problema, el tema), dù kết thúc bằng -a.`, en: `Greek-origin words in -ma are usually ${g.en} (el problema, el tema), even though they end in -a.` }
        : { vi: `Đuôi ${rule.label} → thường là ${g.vi}.`, en: `Ending ${rule.label} → usually ${g.en}.` }
  } else if (rule) {
    exception = true
    reason = {
      vi: `Ngoại lệ: đuôi ${rule.label} thường là ${G[rule.gender].vi}, nhưng từ này là ${g.vi}. Nhớ cả cụm "${word.article ?? art(gender, false)} ${word.word}".`,
      en: `Exception: ${rule.label} is usually ${G[rule.gender].en}, but this word is ${g.en}. Learn it as "${word.article ?? art(gender, false)} ${word.word}".`,
    }
  } else {
    reason = {
      vi: `Đuôi này (${h.endsWith('e') ? '-e' : 'phụ âm'}) không cho biết giống, phải nhớ kèm mạo từ: "${word.article ?? art(gender, false)} ${word.word}" là ${g.vi}.`,
      en: `This ending (${h.endsWith('e') ? '-e' : 'consonant'}) gives no clue, so learn the article with it: "${word.article ?? art(gender, false)} ${word.word}" is ${g.en}.`,
    }
  }
  let extra: Both | undefined
  if (gender === 'f' && word.article === 'el') {
    extra = {
      vi: `Vẫn là giống cái: dùng "el" chỉ vì từ bắt đầu bằng âm "a" nhấn, đọc "la ${word.word}" bị dính hai chữ a. Số nhiều vẫn là "las", tính từ vẫn ở dạng cái: el ${word.word} fría.`,
      en: `Still feminine: "el" is used only because the word starts with a stressed "a" ("la ${word.word}" would blur). The plural is "las", and adjectives stay feminine: el ${word.word} fría.`,
    }
  } else if (word.otherForm) {
    const same = word.otherForm.split(' ').slice(1).join(' ') === word.word
    extra = same
      ? { vi: `Từ chỉ người, dùng chung cho nam và nữ, chỉ đổi mạo từ: ${word.article} ${word.word} (nam) · ${word.otherForm} (nữ).`, en: `A person noun used for both sexes; only the article changes: ${word.article} ${word.word} (male) · ${word.otherForm} (female).` }
      : gender === 'm'
        ? { vi: `Từ chỉ người. Nói về nữ thì đổi thành: ${word.otherForm}. Nhóm có cả nam lẫn nữ dùng dạng đực số nhiều: ${plural}.`, en: `A person noun. For a woman use: ${word.otherForm}. A mixed group takes the masculine plural: ${plural}.` }
        : { vi: `Từ chỉ người. Nói về nam thì đổi thành: ${word.otherForm}.`, en: `A person noun. For a man use: ${word.otherForm}.` }
  }
  return { gender, plural, reason, exception, extra }
}
