import { barFill } from '../lib/barFill'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { entries, units } from '../content'
import type { Unit } from '../content/schema'
import { db } from '../lib/db'
import { levelDates, pace } from '../lib/eta'
import { dayKey } from '../lib/progress'
import { useSettings } from '../settings'
import { Icon } from './Art'
import { useUnits } from '../lib/useCurrentUnit'

/** Các chặng của lộ trình đang chọn; chặng chưa có nội dung thì nói rõ */
export default function Roadmap({ detail }: { detail?: boolean }) {
  const { t, study, lang } = useSettings()
  const learned = useLiveQuery(async () => new Set((await db.reviewStates.toArray()).map((s) => s.wordId)))
  const { unlocked, passed, current } = useUnits()
  // Lần đầu đạt kiểm tra của từng Unit (thứ tiếng đang học), để ước tính tốc độ
  const firstPass = useLiveQuery(async () => {
    const first = new Map<string, number>()
    for (const a of await db.attempts.where('kind').equals('done:test').toArray())
      if (a.wordId.startsWith(`${study}.`)) first.set(a.wordId, Math.min(first.get(a.wordId) ?? Infinity, a.at))
    return [...first.values()]
  }, [study])
  const counts = new Map<string, number>()
  for (const e of entries) if (learned?.has(e.id)) counts.set(e.unitId, (counts.get(e.unitId) ?? 0) + 1)
  const levels = study === 'es' ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] : [1, 2, 3, 4, 5, 6].map((n) => `HSK ${n}`)
  const steps = [
    { label: t('howToLearn'), icon: 'memory-tips', level: '', to: '/intro/how', id: 'how' },
    ...(study === 'zh'
      ? [{ label: t('pinyinIntro'), icon: 'pinyin', level: '', to: '/intro/pinyin', id: 'zh.pinyin' }, { label: t('hanziIntro'), icon: 'hanzi', level: '', to: '/intro/hanzi', id: 'zh.hanzi' }]
      : [{ label: t('soundsIntro'), icon: 'listening', level: '', to: '/intro/sounds', id: 'es.sounds' }]),
    ...levels.map((level) => ({ label: level, icon: 'path', level, to: '', id: '' })),
  ]
  const withUnits = steps.map((step) => ({
    ...step,
    own: units.filter((u) => u.lang === study && (u.lang === 'es' ? u.level : `HSK ${u.level}`) === step.level),
  }))
  const perDay = pace(firstPass ?? [])
  const dates = levelDates(withUnits.filter((s) => s.level).map((s) => ({ level: s.level, left: s.own.filter((u) => !passed.has(u.id)).length })), perDay)
  const dateText = (at: number) => new Date(at).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })
  // Cấp độ chưa có bài gom thành một dòng "Sắp có" cho gọn
  const later = withUnits.filter((s) => s.level && !s.own.length)
  return (
    <>
    {detail && firstPass && (
      <p className="mb-2 rounded-xl bg-accent/10 px-3 py-2 text-base">
        {perDay ? t('etaPace').replace('{n}', String(Math.round(perDay * 7 * 10) / 10)) : t('etaHint')}
      </p>
    )}
    <ol className="flex flex-col">
      {withUnits.filter((s) => !s.level || s.own.length).map((step) => (
        <li key={step.label} className="border-b border-line py-2 last:border-b-0">
          {step.to ? (
            <Link to={step.to} className="flex min-h-11 items-center gap-3 rounded-xl hover:bg-accent/5">
              <Icon name={step.icon} size={36} />
              <span className="font-bold">{step.label}</span>
              {passed.has(step.id) ? <span className="ml-auto rounded-button bg-correct/25 px-2 py-0.5 text-xs font-bold">{t('introDone')}</span> : <span className="ml-auto"><Chevron /></span>}
            </Link>
          ) : (
            // Mỗi cấp thu gọn được; mở sẵn cấp đang học
            <Fold open={step.own.some((u) => u.id === current?.id)} summary={
              <>
                <Icon name={step.icon} size={36} />
                <span className="font-bold">{step.label}</span>
                <span className="ml-auto flex flex-col items-end text-sm text-text-muted">
                  <span className="num">{step.own.filter((u) => passed.has(u.id)).length}/{step.own.length} {t('units')}</span>
                  {dates.get(step.level) && <span className="num text-xs">{t('etaBy')} {dateText(dates.get(step.level)!)}</span>}
                </span>
              </>
            }>
              {/* Câu giải thích khóa chỉ hiện một lần cho cả cấp, không lặp trên từng Unit */}
              {step.own.some((u, i) => i > 0 && !unlocked.has(u.id)) && <p className="px-1 pt-2 text-base text-text-muted">{t('lockedHelp')}</p>}
              {step.own.map((unit) => (
                <UnitRow key={unit.id} unit={unit} done={counts.get(unit.id) ?? 0} detail={detail} current={unit.id === current?.id} open={unlocked.has(unit.id)} passed={passed.has(unit.id)} />
              ))}
            </Fold>
          )}
        </li>
      ))}
      {later.length > 0 && (
        <li className="pt-3">
          <p className="mb-2 flex items-center gap-2 text-base font-bold text-text-muted">{t('comingSoon')}</p>
          <ul className="flex flex-wrap gap-2">
            {later.map((step) => (
              <li key={step.label} className="rounded-button border-2 border-dashed border-line px-3 py-1 text-sm font-bold text-text-muted">{step.label}</li>
            ))}
          </ul>
        </li>
      )}
    </ol>
    </>
  )
}

/** Khối đóng mở; nội dung chỉ dựng khi mở cho nhẹ máy */
export function Fold({ open, summary, children }: { open: boolean; summary: ReactNode; children: ReactNode }) {
  const [shown, setShown] = useState<boolean>()
  const isOpen = shown ?? open
  return (
    <div>
      <button type="button" aria-expanded={isOpen} className="flex min-h-11 w-full items-center gap-3 rounded-xl text-left hover:bg-accent/5" onClick={() => setShown(!isOpen)}>
        {summary}
        <span className={`shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`}><Chevron /></span>
      </button>
      {isOpen && children}
    </div>
  )
}

function UnitRow({ unit, done, detail, current, open, passed }: { unit: Unit; done: number; detail?: boolean; current: boolean; open: boolean; passed: boolean }) {
  const { t, lang } = useSettings()
  const [more, setMore] = useState<boolean>()
  const skills = more ?? current
  const first = unit === units.find((u) => u.lang === unit.lang)
  const body = (
    <>
      <span className={`num flex size-11 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${open ? 'bg-accent text-on-accent' : 'bg-line'}`}>{unit.unit}</span>
      <span className="min-w-0 flex-1">
        <span className="block leading-tight font-extrabold">{unit.title[lang]}</span>
        {passed && <span className="mt-1 inline-block rounded-button bg-correct/25 px-2 py-0.5 text-xs font-bold">{t('testDone')}</span>}
        {open ? <Progress done={done} total={unit.words.length} /> : first && <span className="text-xs">{t(unit.lang === 'zh' ? 'introNeeded' : 'introNeededEs')}</span>}
      </span>
      {open ? <Chevron /> : <Lock />}
    </>
  )
  return (
    <div className="mt-2 mb-1 flex flex-col gap-2">
      <div className="flex flex-col">
        {open ? (
          <Link to={`/lesson/${unit.id}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-tile border-2 border-accent bg-accent/10 p-3">{body}</Link>
        ) : first ? (
          <Link to={unit.lang === 'zh' ? '/intro/pinyin' : '/intro/sounds'} className="flex min-w-0 flex-1 items-center gap-3 rounded-tile border-2 border-dashed border-line p-3 text-text-muted">{body}</Link>
        ) : (
          <div aria-label={`${t('unitLocked')}: ${unit.title[lang]}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-tile border-2 border-dashed border-line p-3 text-text-muted">{body}</div>
        )}
        {detail && open && (
          <button type="button" aria-expanded={skills} aria-label={`${t('showSkills')}: ${unit.title[lang]}`} className="flex min-h-11 items-center justify-center gap-1.5 self-center px-4 text-sm font-bold text-text-muted" onClick={() => setMore(!skills)}>
            {t('showSkills')}
            <span className={`transition-transform ${skills ? '-rotate-90' : 'rotate-90'}`}><Chevron /></span>
          </button>
        )}
      </div>
      {detail && open && skills && <Skills unitId={unit.id} />}
    </div>
  )
}

function Soon() {
  const { t } = useSettings()
  return <span className="ml-auto rounded-button bg-line px-2 py-0.5 text-xs font-bold text-text-muted">{t('comingSoon')}</span>
}

function Lock() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-text-muted" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

function Progress({ done, total }: { done: number; total: number }) {
  const { t } = useSettings()
  return (
    <div className="mt-1.5 flex items-center gap-2 text-xs">
      <div role="progressbar" aria-label={t('learned')} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="h-2 flex-1 overflow-hidden rounded-full bg-line">
        <div className="bar-fill h-full w-full rounded-full bg-accent" style={barFill((100 * done) / total)} />
      </div>
      <span className="num font-semibold">{done}/{total}</span>
    </div>
  )
}

/** Từ vựng, ngữ pháp, đọc, viết, nghe nằm trong từng Unit */
export function Skills({ unitId }: { unitId: string }) {
  const { t } = useSettings()
  const skills = ['vocabulary', 'grammar', 'reading', 'writing', 'listening', 'speaking', 'test'] as const
  // Kỹ năng đã làm xong ít nhất một lần
  const done = useLiveQuery(
    async () => new Set((await db.attempts.where('wordId').equals(unitId).toArray()).map((a) => `${a.kind.slice(5)}|${dayKey(new Date(a.at))}`)),
    [unitId],
  )
  const finished = (skill: string) => [...(done ?? [])].some((key) => key.startsWith(`${skill}|`))
  return (
    <ul className="grid grid-cols-4 gap-1 text-center text-xs font-bold sm:grid-cols-7">
      {skills.map((skill) => (
        <li key={skill}>
          <Link to={skill === 'vocabulary' ? `/lesson/${unitId}` : `/unit/${unitId}/${skill}`} className={`flex min-h-16 flex-col items-center gap-1 rounded-2xl border-2 py-1 ${finished(skill) ? 'border-correct' : 'border-transparent'}`}>
            <Icon name={skill === 'test' ? 'mock-exam' : skill === 'speaking' ? 'listening' : skill} size={48} />
            {t(skill)}
            {finished(skill) && <span className="sr-only">{t('statusDone')}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
