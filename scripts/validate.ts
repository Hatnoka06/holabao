import { pinyin } from 'pinyin-pro'
import { conceptsFile, unitFile } from '../src/content/schema'

export type SourceFile = { path: string; data: unknown }

const PINYIN_CHARS = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜĀÁǍÀĒÉĚÈŌÓǑÒ\s'’,.?!，。？！]+$/u
const normalize = (s: string) => s.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/gu, '')

/** Ghép tham lam theo từ đã biết; trả về các chữ Hán không thuộc từ nào */
function unknownChars(text: string, known: Set<string>): string[] {
  const chars = [...text]
  const unknown: string[] = []
  for (let i = 0; i < chars.length; ) {
    let length = chars.length - i
    while (length > 0 && !known.has(chars.slice(i, i + length).join(''))) length--
    if (length > 0) i += length
    else {
      if (/\p{Script=Han}/u.test(chars[i])) unknown.push(chars[i])
      i++
    }
  }
  return unknown
}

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

  // Từ vựng ZH đã học tính đến một cấp/Unit
  const order = (level: number, unit: number) => level * 1000 + unit
  const zhWords = units.flatMap(({ unit }) =>
    unit.lang === 'zh' ? unit.words.map((w) => ({ hanzi: w.hanzi, at: order(unit.level, unit.unit) })) : [],
  )

  for (const { path, unit } of units) {
    claim(unit.id, path)
    for (const word of unit.words) {
      claim(word.id, path)
      if (!concepts.has(word.conceptId)) errors.push(`${path}: ${word.id}: conceptId "${word.conceptId}" không tồn tại`)
    }
    for (const item of [...unit.grammar, ...unit.readings]) claim(item.id, path)
    if (unit.lang !== 'zh') continue

    const known = new Set(zhWords.filter((w) => w.at <= order(unit.level, unit.unit)).map((w) => w.hanzi))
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
