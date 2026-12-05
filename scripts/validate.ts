import { pinyin } from 'pinyin-pro'
import { conceptsFile, unitFile } from '../src/content/schema'

export type SourceFile = { path: string; data: unknown }

const PINYIN_CHARS = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜĀÁǍÀĒÉĚÈŌÓǑÒ\s'’,.?!，。？！]+$/u
const normalize = (s: string) => s.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/gu, '')

/** Ghép tham lam theo từ đã biết; trả về các chữ Hán không thuộc từ nào */
/** Chữ Hán không ghép được từ các từ đã biết (chọn cách tách ít chữ lạ nhất, vd 十分钟 = 十 + 分钟) */
function unknownChars(text: string, known: Set<string>): string[] {
  const chars = [...text]
  const best: string[][] = Array.from({ length: chars.length + 1 }, () => [])
  for (let i = chars.length - 1; i >= 0; i--) {
    // 儿 sau một chữ Hán là âm "er hóa" (一点儿, 玩儿), không phải từ mới
    const erhua = chars[i] === '儿' && i > 0 && /\p{Script=Han}/u.test(chars[i - 1])
    let pick = !erhua && /\p{Script=Han}/u.test(chars[i]) ? [chars[i], ...best[i + 1]] : best[i + 1]
    for (let end = i + 1; end <= chars.length; end++)
      if (best[end].length < pick.length && known.has(chars.slice(i, end).join(''))) pick = best[end]
    best[i] = pick
  }
  return best[0]
}

// Không có mục riêng trong danh sách HSK nhưng người học gặp từ cấp 1 (没 trong 没有) và họ người Trung phổ biến
const ALWAYS_KNOWN = ['没', '话', '房', '王', '李', '林']

export function validate(files: SourceFile[]) {
  const errors: string[] = []
  const warnings: string[] = []
  const concepts = new Set<string>()
  const ids = new Set<string>()
  const units: { path: string; unit: ReturnType<typeof unitFile.parse> }[] = []

  const claim = (id: string, path: string) => {
    if (ids.has(id)) errors.push(`${path}: trùng ID ${id}`)
    ids.add(id)
  }

  for (const { path, data } of files) {
    const isConcept = path.includes('/concepts/')
    const parsed = isConcept ? conceptsFile.safeParse(data) : unitFile.safeParse(data)
    if (!parsed.success) {
      for (const issue of parsed.error.issues) errors.push(`${path}: ${issue.path.join('.')}: ${issue.message}`)
    } else if (Array.isArray(parsed.data)) {
      for (const concept of parsed.data) {
        claim(`concept:${concept.id}`, path)
        concepts.add(concept.id)
      }
    } else {
      units.push({ path, unit: parsed.data })
    }
  }

  // SPEC 8: câu ZH chỉ dùng từ thuộc cấp hiện tại hoặc thấp hơn
  const zhWords = units.flatMap(({ unit }) =>
    unit.lang === 'zh' ? unit.words.map((w) => ({ hanzi: w.hanzi, level: unit.level })) : [],
  )

  for (const { path, unit } of units) {
    claim(unit.id, path)
    for (const word of unit.words) {
      claim(word.id, path)
      if (!concepts.has(word.conceptId)) errors.push(`${path}: ${word.id}: conceptId "${word.conceptId}" không tồn tại`)
    }
    for (const item of [...unit.grammar, ...unit.readings]) claim(item.id, path)
    if (unit.lang !== 'zh') continue

    const known = new Set([...ALWAYS_KNOWN, ...zhWords.filter((w) => w.level <= unit.level).map((w) => w.hanzi)])
    const sentences = [...unit.grammar.flatMap((g) => g.examples), ...unit.readings.flatMap((r) => r.lines)]
    for (const s of sentences) {
      if (!s.pinyin || !PINYIN_CHARS.test(s.pinyin)) errors.push(`${path}: câu "${s.text}": thiếu pinyin hoặc dấu thanh không hợp lệ`)
    }
    const exercised = unit.grammar.flatMap((g) => g.exercises.map((e) => (e.type === 'order' ? e.text : e.before + e.answer + e.after)))
    for (const text of [...sentences.map((s) => s.text), ...exercised]) {
      const unknown = unknownChars(text, known)
      if (unknown.length) errors.push(`${path}: câu "${text}" có chữ ngoài cấp: ${unknown.join('')}`)
    }

    for (const word of unit.words) {
      for (const text of [word.pinyin, ...word.examples.map((e) => e.pinyin)]) {
        if (!PINYIN_CHARS.test(text)) errors.push(`${path}: ${word.id}: dấu thanh không hợp lệ trong "${text}"`)
      }
      const expected = [true, false].map((toneSandhi) => normalize(pinyin(word.hanzi, { toneSandhi })))
      if (!expected.includes(normalize(word.pinyin)))
        warnings.push(`${path}: ${word.id}: pinyin "${word.pinyin}" lệch pinyin-pro "${pinyin(word.hanzi)}"`)

      for (const example of word.examples) {
        const allowed = example.newWord ? new Set([...known, example.newWord]) : known
        const unknown = unknownChars(example.text, allowed)
        if (unknown.length)
          errors.push(`${path}: ${word.id}: câu "${example.text}" có chữ ngoài cấp: ${unknown.join('')}`)
      }
    }
  }
  return { errors, warnings }
}
