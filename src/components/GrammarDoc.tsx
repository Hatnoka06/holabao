import { formulaFor, hasVietnamese, headLabel, mistakeLine, tableRows } from '../lib/labels'
import type { GrammarPoint } from '../content/schema'
import { useSettings } from '../settings'
import Sentence from './Sentence'
import { htmlLang } from './WordCard'

/**
 * Một bài ngữ pháp đọc như trang sách: công thức, tóm tắt, các mục có tiêu đề
 * (kèm bảng và ví dụ), lỗi hay gặp, mẹo nhớ, rồi ví dụ tổng hợp.
 */
export default function GrammarDoc({ point, lang, number }: { point: GrammarPoint; lang: 'es' | 'zh'; number?: number }) {
  const { t, lang: ui } = useSettings()
  return (
    <article id={point.id} className="flex scroll-mt-24 flex-col gap-4">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">
          {number !== undefined && <span className="num mr-2 text-accent">{number}.</span>}
          {point.title[ui]}
        </h2>
        <div className="rounded-2xl border-2 border-accent/60 bg-accent/10 px-4 py-3">
          <p className="text-base font-bold text-text-muted">{t('gFormula')}</p>
          <p lang={htmlLang(lang)} className="font-bold" {...untranslated(formulaFor(point, ui), ui)}>{formulaFor(point, ui)}</p>
        </div>
        <p>{point.explain[ui]}</p>
      </header>

      {point.sections?.map((section, i) => (
        <section key={i} className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">
            <span className="num mr-2 text-text-muted">{number !== undefined ? `${number}.${i + 1}` : i + 1}</span>
            {section.heading[ui]}
          </h3>
          <Body text={section.body[ui]} />
          {section.table && <GrammarTable table={section.table} ui={ui} />}
          {section.examples?.map((line) => <Sentence key={line.text} line={line} lang={lang} />)}
        </section>
      ))}

      {point.mistakes && point.mistakes.length > 0 && (
        <section className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">{t('gMistakes')}</h3>
          {point.mistakes.map((m) => (
            <div key={m.wrong} className="flex flex-col gap-1 rounded-2xl border-2 border-line p-3">
              <p lang={htmlLang(lang)}><span aria-hidden="true" className="mr-2 font-bold text-wrong">✗</span><s className="decoration-wrong decoration-2" {...untranslated(mistakeLine(m, 'wrong', ui), ui)}>{mistakeLine(m, 'wrong', ui)}</s></p>
              <p lang={htmlLang(lang)}><span aria-hidden="true" className="mr-2 font-bold text-correct">✓</span><b {...untranslated(mistakeLine(m, 'right', ui), ui)}>{mistakeLine(m, 'right', ui)}</b></p>
              <p className="text-base text-text-muted">{m.why[ui]}</p>
            </div>
          ))}
        </section>
      )}

      {point.tip && (
        <p className="rounded-2xl bg-tint-butter px-4 py-3 text-outline">
          <b>{t('gTip')}: </b>{point.tip[ui]}
        </p>
      )}

      <section className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold">{t('gExamples')}</h3>
        {point.examples.map((line) => <Sentence key={line.text} line={line} lang={lang} />)}
      </section>
      {point.needsReview && <p className="text-base text-text-muted">{t('draft')}</p>}
    </article>
  )
}

/** Mục lục: bấm để nhảy tới bài */
export function GrammarToc({ points }: { points: GrammarPoint[] }) {
  const { t, lang: ui } = useSettings()
  if (points.length < 2) return null
  return (
    <nav aria-label={t('gContents')} className="flex flex-col gap-2 rounded-2xl border-2 border-line p-3">
      <p className="font-bold">{t('gContents')}</p>
      <ol className="flex flex-col gap-1">
        {points.map((p, i) => (
          <li key={p.id}>
            <a href={`#${p.id}`} className="flex min-h-11 items-center gap-2 rounded-xl px-2 hover:bg-accent/10" onClick={(e) => {
              e.preventDefault()
              document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              <span className="num text-accent">{i + 1}.</span> {p.title[ui]}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Lời giảng: mỗi dòng một đoạn; các dòng bắt đầu bằng "•" hoặc "1." gom thành danh sách */
function Body({ text }: { text: string }) {
  const blocks: { list?: 'ul' | 'ol'; lines: string[] }[] = []
  for (const line of text.split('\n')) {
    const bullet = /^•\s*/.test(line) ? 'ul' : /^\d+\.\s/.test(line) ? 'ol' : undefined
    const clean = line.replace(/^•\s*/, '').replace(/^\d+\.\s/, '')
    const last = blocks[blocks.length - 1]
    if (bullet && last?.list === bullet) last.lines.push(clean)
    else blocks.push({ list: bullet, lines: [clean] })
  }
  return (
    <>
      {blocks.map((b, i) =>
        b.list === 'ul' ? (
          <ul key={i} className="flex list-disc flex-col gap-1 pl-6 marker:text-accent">{b.lines.map((l, k) => <li key={k}>{l}</li>)}</ul>
        ) : b.list === 'ol' ? (
          <ol key={i} className="flex list-decimal flex-col gap-1 pl-6 marker:font-bold marker:text-accent">{b.lines.map((l, k) => <li key={k}>{l}</li>)}</ol>
        ) : (
          <p key={i}>{b.lines[0]}</p>
        ),
      )}
    </>
  )
}

/** Bảng trong bài ngữ pháp. Cột "Nghĩa" (chỉ có tiếng Việt) ẩn khi app là tiếng Anh vì giáo trình chưa có nghĩa tiếng Anh cho cột này */
function GrammarTable({ table, ui }: { table: { head: string[]; headEn?: string[]; rows: string[][]; rowsEn?: string[][] }; ui: 'vi' | 'en' }) {
  // Chưa có bản tiếng Anh của các ô thì ẩn cột Nghĩa (toàn tiếng Việt) ở giao diện tiếng Anh
  const shown = table.head.map((h, i) => ({ h, i })).filter(({ h }) => ui === 'vi' || table.rowsEn || !/Nghĩa/.test(h))
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full border-collapse text-left text-sm [overflow-wrap:break-word]">
        <thead>
          <tr>{shown.map(({ i }) => <th key={i} className="border-b-2 border-line px-2 py-1.5 font-bold" {...untranslated(headLabel(table, i, ui), ui)}>{headLabel(table, i, ui)}</th>)}</tr>
        </thead>
        <tbody>
          {tableRows(table, ui).map((row, r) => (
            <tr key={r} className="odd:bg-accent/5">
              {shown.map(({ i }) => <td key={i} className="border-b border-line px-2 py-1.5" {...untranslated(row[i], ui)}>{row[i]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Nội dung chỉ có tiếng Việt (chưa có bản tiếng Anh trong giáo trình): đánh dấu để dễ tìm và bổ sung sau, xem OPEN_QUESTIONS.md */
const untranslated = (text: string, ui: 'vi' | 'en') => (ui === 'en' && hasVietnamese(text) ? { 'data-untranslated': '' } : {})
