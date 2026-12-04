import { Link } from 'react-router'
import { units } from '../content'
import { useSettings } from '../settings'
import { Icon } from './Art'

/** Các chặng của lộ trình đang chọn; chặng chưa có nội dung thì nói rõ */
export default function Roadmap({ detail }: { detail?: boolean }) {
  const { t, study, lang } = useSettings()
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
              <Icon name={step.icon} size={36} className={`chip rounded-xl ${own.length ? '' : 'opacity-60'}`} />
              <span className="font-bold">{step.label}</span>
              {!own.length && <span className="ml-auto text-sm text-text-muted">{t('noContent')}</span>}
            </div>
            {own.map((unit) => (
              <div key={unit.id} className="mt-1 mb-2 flex flex-col gap-2">
                <Link to={`/lesson/${unit.id}`} className="flex min-h-12 items-center rounded-2xl border-2 border-accent bg-accent/15 px-4 py-2 font-bold">
                  {t('unit')} {unit.unit}: {unit.title[lang]} ({unit.words.length} {t('words')})
                </Link>
                {detail && <Skills unitId={unit.id} />}
              </div>
            ))}
          </li>
        )
      })}
    </ol>
  )
}

/** Từ vựng, ngữ pháp, đọc, viết, nghe nằm trong từng Unit */
function Skills({ unitId }: { unitId: string }) {
  const { t } = useSettings()
  const skills = ['vocabulary', 'grammar', 'reading', 'writing', 'listening'] as const
  return (
    <ul className="grid grid-cols-5 gap-1 text-center text-xs font-bold">
      {skills.map((skill) => {
        const body = (
          <>
            <Icon name={skill} size={40} className="chip rounded-xl" />
            {t(skill)}
          </>
        )
        return (
          <li key={skill}>
            {skill === 'vocabulary' ? (
              <Link to={`/lesson/${unitId}`} className="flex min-h-16 flex-col items-center gap-1">{body}</Link>
            ) : (
              <span className="flex min-h-16 flex-col items-center gap-1 text-text-muted">
                <span className="flex flex-col items-center gap-1 opacity-50">{body}</span>
                <span className="font-normal">{t('soon')}</span>
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
