import { hasVietnamese } from '../lib/labels'
import { z } from 'zod'

const text = z.string().trim().min(1)
const both = z.object({ vi: text, en: text })

const common = {
  id: z.string().regex(/^[a-z0-9.-]+$/),
  conceptId: text,
  vi: text,
  en: text,
  pos: z.enum(['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'phrase', 'particle', 'number', 'measure', 'other']),
  emoji: text.optional(),
  mnemonic: both.optional(),
  bridge: both.optional(),
  needsReview: z.boolean(),
}

const zhExample = z.object({ text, pinyin: text, vi: text, en: text, newWord: text.optional() })
export const zhWord = z.object({
  ...common,
  hanzi: z.string().regex(/^\p{Script=Han}+$/u, 'chỉ gồm chữ Hán'),
  pinyin: text,
  hanViet: text,
  level: z.number().int().min(1).max(6),
  examples: z.array(zhExample).min(1),
})

const forms = z.tuple([text, text, text, text, text, text])
export const esWord = z
  .object({
    ...common,
    word: text,
    article: z.enum(['el', 'la', 'los', 'las']).optional(),
    // Giống ngữ pháp, chỉ cần ghi khi không suy được từ đuôi -o/-a
    gender: z.enum(['m', 'f']).optional(),
    level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
    examples: z.array(z.object({ text, vi: text, en: text })).min(1),
    falseFriend: both.optional(),
    // yo, tú, él, nosotros, vosotros, ellos
    conjugation: z.record(z.string(), forms).optional(),
    // Danh từ chỉ người: dạng cho giới còn lại, vd. "la amiga" (cặp -o/-a) hay "la estudiante" (chỉ đổi mạo từ)
    otherForm: text.optional(),
  })
  .superRefine((word, ctx) => {
    if (word.pos === 'noun') {
      const gender = word.gender ?? (word.word.endsWith('o') ? 'm' : word.word.endsWith('a') ? 'f' : undefined)
      if (!word.article) ctx.addIssue({ code: 'custom', path: ['article'], message: 'danh từ thiếu mạo từ' })
      else if (!gender) ctx.addIssue({ code: 'custom', path: ['gender'], message: 'cần ghi giống để kiểm tra mạo từ' })
      // el agua, el hambre: từ giống cái bắt đầu bằng "a" nhấn dùng el cho dễ đọc
      else if (word.article === 'el' && gender === 'f' && /^h?[aá]/i.test(word.word)) return
      else if ((['el', 'los'].includes(word.article) ? 'm' : 'f') !== gender)
        ctx.addIssue({ code: 'custom', path: ['article'], message: `mạo từ "${word.article}" không khớp giống` })
    }
    if (word.pos === 'verb' && !word.conjugation)
      ctx.addIssue({ code: 'custom', path: ['conjugation'], message: 'động từ thiếu bảng chia' })
  })

// speaker: tên người nói, chỉ có ở hội thoại
const sentence = z.object({ text, pinyin: text.optional(), vi: text, en: text, speaker: text.optional() })
const exercise = z.discriminatedUnion('type', [
  z.object({ type: z.literal('cloze'), before: z.string(), after: z.string(), answer: text, options: z.array(text).min(2), vi: text, en: text })
    .refine((e) => e.options.includes(e.answer), { message: 'đáp án không nằm trong lựa chọn', path: ['options'] }),
  z.object({ type: z.literal('order'), text, vi: text, en: text }),
])
// Bản tiếng Anh của công thức, tiêu đề bảng: không được còn chữ tiếng Việt
const english = text.refine((s) => !hasVietnamese(s), { message: 'bản tiếng Anh còn chữ tiếng Việt' })
// Một mục trong bài ngữ pháp: tiêu đề, lời giảng, bảng (nếu cần), ví dụ riêng của mục
const grammarSection = z.object({
  heading: both,
  body: both,
  // headEn: tiêu đề cột tiếng Anh (cùng số cột với head), dùng khi giao diện là tiếng Anh
  // rowsEn: toàn bộ hàng bản tiếng Anh (cùng số hàng, số cột với rows), dùng khi giao diện là tiếng Anh
  table: z.object({ head: z.array(z.string()).min(2), rowsEn: z.array(z.array(z.string().refine((s) => !hasVietnamese(s), { message: 'bản tiếng Anh còn chữ tiếng Việt' }))).optional(), headEn: z.array(z.string().refine((s) => !hasVietnamese(s), { message: 'bản tiếng Anh còn chữ tiếng Việt' })).optional(), rows: z.array(z.array(z.string())).min(1) })
    .refine((t) => !t.headEn || t.headEn.length === t.head.length, { message: 'headEn phải có cùng số cột với head', path: ['headEn'] })
    .refine((t) => !t.rowsEn || (t.rowsEn.length === t.rows.length && t.rowsEn.every((r, i) => r.length === t.rows[i].length)), { message: 'rowsEn phải cùng số hàng, số cột với rows', path: ['rowsEn'] })
    .optional(),
  examples: z.array(sentence).optional(),
})
export const grammarPoint = z.object({
  id: z.string().regex(/^[a-z0-9.-]+$/), title: both, pattern: text, explain: both,
  // Công thức tiếng Anh, dùng khi giao diện là tiếng Anh (pattern có chữ tiếng Việt)
  patternEn: english.optional(),
  examples: z.array(sentence).min(1), exercises: z.array(exercise).min(1), needsReview: z.boolean(),
  sections: z.array(grammarSection).optional(),
  // Lỗi hay gặp: câu sai, câu đúng, vì sao
  // wrongEn, rightEn: bản tiếng Anh khi câu có chú thích tiếng Việt
  mistakes: z.array(z.object({ wrong: text, right: text, wrongEn: english.optional(), rightEn: english.optional(), why: both })).optional(),
  tip: both.optional(),
})
export const reading = z.object({
  id: z.string().regex(/^[a-z0-9.-]+$/), title: both, lines: z.array(sentence).min(2), needsReview: z.boolean(),
  questions: z.array(
    z.object({ q: both, options: z.array(both).min(2), answer: z.number().int().min(0) })
      .refine((q) => q.answer < q.options.length, { message: 'đáp án ngoài danh sách', path: ['answer'] }),
  ).min(1),
})

const unitBase = { id: text, unit: z.number().int().positive(), title: both, grammar: z.array(grammarPoint).default([]), readings: z.array(reading).default([]) }
export const unitFile = z.discriminatedUnion('lang', [
  z.object({ ...unitBase, lang: z.literal('zh'), level: z.number().int().min(1).max(6), words: z.array(zhWord).min(1) }),
  z.object({ ...unitBase, lang: z.literal('es'), level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']), words: z.array(esWord).min(1) }),
])

export const conceptsFile = z.array(z.object({ id: text, vi: text, en: text }))

export type ZhWord = z.infer<typeof zhWord>
export type EsWord = z.infer<typeof esWord>
export type Unit = z.infer<typeof unitFile>
export type Sentence = z.infer<typeof sentence>
export type Exercise = z.infer<typeof exercise>
export type GrammarPoint = z.infer<typeof grammarPoint>
export type GrammarSection = z.infer<typeof grammarSection>
export type Reading = z.infer<typeof reading>
