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
  return (
    <ol className="flex flex-col">
      {steps.map((step) => {
        const own = units.filter((u) => u.lang === study && (u.lang === 'es' ? u.level : `HSK ${u.level}`) === step.level)
        return (
          <li key={step.label} className="border-b border-line py-2 last:border-b-0">
            <div className="flex min-h-11 items-center gap-3">
              <Icon name={step.icon} size={40} className={own.length ? '' : '[&>*]:opacity-60'} />
              <span className="font-bold">{step.label}</span>
              {!own.length && <span className="ml-auto text-sm text-text-muted">{t('noContent')}</span>}
            </div>
            {own.map((unit) => (
              <div key={unit.id} className="mt-1 mb-2 flex flex-col gap-2">
                <Link to={`/lesson/${unit.id}`} className="flex min-h-12 items-center rounded-2xl border-2 border-accent bg-accent/15 px-4 py-2 font-bold">
                  {t('unit')} {unit.unit}: {unit.title[lang]} ({unit.words.length} {t('words')})
                </Link>
                <Progress done={entries.filter((e) => e.unitId === unit.id && learned?.has(e.id)).length} total={unit.words.length} />
                {detail && <Skills unitId={unit.id} />}
              </div>
            ))}
          </li>
        )
      })}
    </ol>
  )
}

function Progress({ done, total }: { done: number; total: number }) {
  const { t } = useSettings()
  return (
    <div className="flex items-center gap-2 text-sm">
      <div role="progressbar" aria-label={t('learned')} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="h-2 flex-1 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(100 * done) / total}%` }} />
      </div>
      <span className="num font-semibold">{done}/{total}</span>
    </div>
  )
}

/** Từ vựng, ngữ pháp, đọc, viết, nghe nằm trong từng Unit */
function Skills({ unitId }: { unitId: string }) {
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
