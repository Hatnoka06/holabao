import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import GrammarDoc, { GrammarToc } from '../components/GrammarDoc'
import { Card, Page } from '../components/Page'
import StudySwitch from '../components/StudySwitch'
import { units } from '../content'
import { levelOf } from '../lib/exam'
import { fold } from '../lib/text'
import { useSettings } from '../settings'

/**
 * Sổ tay ngữ pháp: xem lại mọi bài lý thuyết bất cứ lúc nào, không cần mở bài luyện.
 * Danh sách theo cấp → Unit → bài; có ô tìm; bấm một Unit để đọc toàn bộ bài của Unit đó.
 */
export default function Handbook() {
  const { t, study, lang: ui } = useSettings()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const own = units.filter((u) => u.lang === study && u.grammar.length > 0)
  const open = own.find((u) => u.id === params.get('unit'))
  const q = fold(query.trim())
  const levels = useMemo(() => [...new Set(own.map(levelOf))], [own])

  if (open) {
    const index = own.indexOf(open)
    const prev = own[index - 1]
    const next = own[index + 1]
    const go = (id: string) => {
      setParams({ unit: id })
      window.scrollTo?.(0, 0)
    }
    return (
      <div data-study={study}>
        <Page title={`${levelOf(open)} · Unit ${open.unit}`}>
          <button type="button" className="self-start font-bold underline" onClick={() => setParams({})}>← {t('gHandbook')}</button>
          <p className="-mt-2 text-lg text-text-muted">{open.title[ui]}</p>
          <GrammarToc points={open.grammar} />
          {open.grammar.map((point, i) => (
            <Card key={point.id}><GrammarDoc point={point} lang={open.lang} number={i + 1} /></Card>
          ))}
          <Link to={`/unit/${open.id}/grammar`} className="flex min-h-11 items-center self-center px-2 font-bold underline">{t('gPractiseUnit')}</Link>
          <div className="flex justify-between gap-2">
            {prev ? <button type="button" className="flex min-h-11 items-center gap-1 rounded-full border-2 border-line pr-4 pl-3 font-bold" onClick={() => go(prev.id)}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>Unit {prev.unit}</button> : <span />}
            {next && <button type="button" className="flex min-h-11 items-center gap-1 rounded-full border-2 border-line pr-3 pl-4 font-bold" onClick={() => go(next.id)}>Unit {next.unit}<svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg></button>}
          </div>
        </Page>
      </div>
    )
  }

  return (
    <div data-study={study}>
      <Page title={t('gHandbook')} aside={<StudySwitch />}>
        <p className="-mt-2 text-text-muted">{t('gHandbookHelp')}</p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('gSearch')}
          aria-label={t('gSearch')}
          className="min-h-12 rounded-2xl border-2 border-line bg-card px-4"
        />
        {levels.map((level) => {
          const list = own.filter((u) => levelOf(u) === level)
          const rows = list.flatMap((u) =>
            u.grammar
              .filter((p) => !q || fold(`${p.title.vi} ${p.title.en} ${p.pattern} ${p.patternEn ?? ''}`).includes(q))
              .map((p) => ({ u, p })),
          )
          if (q && rows.length === 0) return null
          return (
            <section key={level} className="flex flex-col gap-2">
              <h2 className="text-xl font-semibold">{level}</h2>
              {q ? (
                rows.map(({ u, p }) => (
                  <button key={p.id} type="button" className="flex min-h-12 flex-col rounded-2xl border-2 border-line bg-card px-4 py-2 text-left hover:border-accent" onClick={() => {
                    setParams({ unit: u.id })
                    requestAnimationFrame(() => document.getElementById(p.id)?.scrollIntoView({ block: 'start' }))
                  }}>
                    <span className="font-bold">{p.title[ui]}</span>
                    <span className="text-sm text-text-muted">Unit {u.unit} · {u.title[ui]}</span>
                  </button>
                ))
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {list.map((u) => (
                    <button key={u.id} type="button" className="flex min-h-14 flex-col rounded-2xl border-2 border-line bg-card px-4 py-2 text-left hover:border-accent" onClick={() => {
                      setParams({ unit: u.id })
                      window.scrollTo?.(0, 0)
                    }}>
                      <span className="font-bold">Unit {u.unit} · {u.title[ui]}</span>
                      <span className="text-sm text-text-muted">{u.grammar.map((p) => p.title[ui]).join(' · ')}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </Page>
    </div>
  )
}
