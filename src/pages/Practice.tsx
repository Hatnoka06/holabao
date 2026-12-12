import { useLiveQuery } from 'dexie-react-hooks'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon } from '../components/Art'
import Loading from '../components/Loading'
import { Card, Page } from '../components/Page'
import { Fold, Skills } from '../components/Roadmap'
import StudySwitch from '../components/StudySwitch'
import { byId, units } from '../content'
import { db } from '../lib/db'
import { useSettings } from '../settings'
import { useCurrentUnit } from '../lib/useCurrentUnit'
import { levelOf, levelSlug } from '../lib/exam'
import { useExamResults } from './Exam'

/** Mọi cách luyện ở một chỗ: ôn thẻ, kiểm tra nhanh, lỗi sai, rồi từng kỹ năng của từng Unit */
export default function Practice() {
  const { t, study, lang } = useSettings()
  const current = useCurrentUnit()
  const data = useLiveQuery(async () => ({
    due: (await db.reviewStates.where('due').belowOrEqual(Date.now()).toArray()).filter((s) => byId.get(s.wordId)?.lang === study).length,
    mistakes: (await db.mistakes.toArray()).filter((m) => byId.get(m.wordId)?.lang === study).length,
  }), [study])
  const exams = useExamResults()
  if (!data) return <Loading />
  const own = units.filter((u) => u.lang === study)
  const levels = [...new Set(own.map(levelOf))]
  return (
    <div data-study={study}>
      <Page title={t('practice')} aside={<StudySwitch />}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Tile to="/review" icon="review" title={t('review')} note={t('reviewHelp')} badge={data.due} highlight={data.due > 0} />
          <Tile to="/practice/quiz" icon="quiz" title={t('quickQuiz')} note={t('quickQuizHelp')} highlight={data.due === 0} />
          <Tile to="/practice/quiz?mode=mistakes" icon="mistakes" title={t('mistakesQuiz')} note={t('mistakeBook')} badge={data.mistakes} />
          <Tile to="/grammar" icon="grammar" title={t('gHandbook')} note={t('gHandbookNote')} />
        </div>
        <h2 className="mt-2 text-xl font-semibold">{t('exam')}</h2>
        <p className="-mt-2 text-base text-text-muted">{t('examHelp')}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {levels.map((level) => {
            const result = exams?.get(`exam.${study}.${levelSlug(level)}`)
            return (
              <Link key={level} to={`/exam/${study}/${levelSlug(level)}`} className="flex min-h-16 items-center justify-between gap-2 rounded-tile border-2 border-line bg-card px-4 py-3 hover:border-accent">
                <span className="font-extrabold">{level}</span>
                <span className={`num text-sm font-bold ${result ? '' : 'text-text-muted'}`}>
                  {result ? `${result.best.total >= 60 ? '✓ ' : ''}${result.best.total}%` : t('examNone')}
                </span>
              </Link>
            )
          })}
        </div>
        <h2 className="mt-2 text-xl font-semibold">{t('byUnit')}</h2>
        {levels.map((level) => {
          const inLevel = own.filter((u) => levelOf(u) === level)
          return (
          <Card key={level} className="!py-3">
          <Fold open={inLevel.some((u) => u.id === current?.id)} summary={<span className="font-extrabold">{level}</span>}>
          <div className="flex flex-col gap-2 pt-2">
          {inLevel.map((unit) => (
          <div key={unit.id} className="rounded-tile border border-line p-3">
            <Fold open={unit.id === current?.id} summary={
              <>
                <span className="num flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-on-accent">{unit.unit}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">{unit.title[lang]}</span>
                  <span className="text-xs text-text-muted">{unit.lang === 'es' ? unit.level : `HSK ${unit.level}`}</span>
                </span>
              </>
            }>
              <div className="pt-3"><Skills unitId={unit.id} /></div>
            </Fold>
          </div>
          ))}
          </div>
          </Fold>
          </Card>
          )
        })}
      </Page>
    </div>
  )
}

function Tile({ to, icon, title, note, badge, highlight }: { to: string; icon: string; title: string; note: ReactNode; badge?: number; highlight?: boolean }) {
  return (
    <Link to={to} className={`rise relative flex items-center gap-3 rounded-tile border-2 bg-card p-4 sm:flex-col sm:items-start ${highlight ? 'border-accent' : 'border-line'}`}>
      <Icon name={icon} size={52} />
      <span className="min-w-0 flex-1">
        <span className="block font-extrabold">{title}</span>
        <span className="block text-sm text-text-muted">{note}</span>
      </span>
      {!!badge && (
        <span className="num absolute top-3 right-3 flex h-7 min-w-7 items-center justify-center rounded-full bg-accent px-2 text-sm font-bold text-on-accent">{badge}</span>
      )}
    </Link>
  )
}
