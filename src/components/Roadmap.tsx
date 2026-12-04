import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { entries, units } from '../content'
import { db } from '../lib/db'
import { dayKey } from '../lib/progress'
import { useSettings } from '../settings'
import { Icon } from './Art'

/** Các chặng của lộ trình đang chọn; chặng chưa có nội dung thì nói rõ */
export default function Roadmap({ detail }: { detail?: boolean }) {
  const { t, study, lang } = useSettings()
  const learned = useLiveQuery(async () => new Set((await db.reviewStates.toArray()).map((s) => s.wordId)))
  const levels = study === 'es' ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] : [1, 2, 3, 4, 5, 6].map((n) => `HSK ${n}`)
  const steps = [
    { label: t('howToLearn'), icon: 'memory-tips', level: '' },
    ...(study === 'zh'
      ? [{ label: t('pinyinIntro'), icon: 'pinyin', level: '' }, { label: t('hanziIntro'), icon: 'hanzi', level: '' }]
      : []),
    ...levels.map((level) => ({ label: level, icon: 'path', level })),
  ]
  const withUnits = steps.map((step) => ({
    ...step,
    own: units.filter((u) => u.lang === study && (u.lang === 'es' ? u.level : `HSK ${u.level}`) === step.level),
  }))
  // Cấp độ chưa có bài gom thành một dòng "Sắp có" cho gọn
  const later = withUnits.filter((s) => s.level && !s.own.length)
  return (
    <ol className="flex flex-col">
      {withUnits.filter((s) => !s.level || s.own.length).map((step) => (
        <li key={step.label} className="border-b border-line py-2 last:border-b-0">
          <div className="flex min-h-11 items-center gap-3">
            <Icon name={step.icon} size={36} className={step.own.length ? '' : '[&>*]:opacity-50'} />
            <span className={`font-bold ${step.own.length ? '' : 'text-text-muted'}`}>{step.label}</span>
            {!step.own.length && <Soon />}
          </div>
          {step.own.map((unit) => {
            const done = entries.filter((e) => e.unitId === unit.id && learned?.has(e.id)).length
            return (
              <div key={unit.id} className="mt-2 mb-1 flex flex-col gap-2">
                <Link to={`/lesson/${unit.id}`} className="flex items-center gap-3 rounded-tile border-2 border-accent bg-accent/10 p-3">
                  <span className="num flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-on-accent">{unit.unit}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-tight font-extrabold">{unit.title[lang]}</span>
                    <Progress done={done} total={unit.words.length} />
                  </span>
                  <Chevron />
                </Link>
                {detail && <Skills unitId={unit.id} />}
              </div>
            )
          })}
        </li>
      ))}
      {later.length > 0 && (
        <li className="pt-3">
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-text-muted">{t('comingSoon')}</p>
          <ul className="flex flex-wrap gap-2">
            {later.map((step) => (
              <li key={step.label} className="rounded-button border-2 border-dashed border-line px-3 py-1 text-sm font-bold text-text-muted">{step.label}</li>
            ))}
          </ul>
        </li>
      )}
    </ol>
  )
}

function Soon() {
  const { t } = useSettings()
  return <span className="ml-auto rounded-button bg-line px-2 py-0.5 text-xs font-bold text-text-muted">{t('comingSoon')}</span>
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
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(100 * done) / total}%` }} />
      </div>
      <span className="num font-semibold">{done}/{total}</span>
    </div>
  )
}

/** Từ vựng, ngữ pháp, đọc, viết, nghe nằm trong từng Unit */
export function Skills({ unitId }: { unitId: string }) {
  const { t } = useSettings()
  const skills = ['vocabulary', 'grammar', 'reading', 'writing', 'listening'] as const
  // Kỹ năng đã làm xong ít nhất một lần
  const done = useLiveQuery(
    async () => new Set((await db.attempts.where('wordId').equals(unitId).toArray()).map((a) => `${a.kind.slice(5)}|${dayKey(new Date(a.at))}`)),
    [unitId],
  )
  const finished = (skill: string) => [...(done ?? [])].some((key) => key.startsWith(`${skill}|`))
  return (
    <ul className="grid grid-cols-5 gap-1 text-center text-xs font-bold">
      {skills.map((skill) => (
        <li key={skill}>
          <Link to={skill === 'vocabulary' ? `/lesson/${unitId}` : `/unit/${unitId}/${skill}`} className={`flex min-h-16 flex-col items-center gap-1 rounded-2xl border-2 py-1 ${finished(skill) ? 'border-correct' : 'border-transparent'}`}>
            <Icon name={skill} size={48} />
            {t(skill)}
            {finished(skill) && <span className="sr-only">{t('statusDone')}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
