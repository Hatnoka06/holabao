import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { Icon, Mascot, Scene } from '../components/Art'
import { primary } from '../components/button'
import Loading from '../components/Loading'
import { Card } from '../components/Page'
import Roadmap from '../components/Roadmap'
import StudySwitch from '../components/StudySwitch'
import { byId, entries, units } from '../content'
import { greeting } from '../greeting'
import { db } from '../lib/db'
import { buildPlan, headerMood, weekOf } from '../lib/plan'
import { dayKey, newWordLimits, streak } from '../lib/progress'
import { useSettings } from '../settings'

const WEEKDAYS = { vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
const MILESTONES = [7, 30, 100]

export default function Today() {
  const { t, goal, study, lang } = useSettings()
  const data = useLiveQuery(async () => {
    const now = new Date()
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    return {
      logs: await db.dailyLog.toArray(),
      states: await db.reviewStates.toArray(),
      reviewedToday: await db.attempts.where('at').aboveOrEqual(start).filter((a) => a.review).count(),
      finished: await db.attempts.where('at').aboveOrEqual(start).filter((a) => a.kind.startsWith('done:')).toArray(),
    }
  })
  if (!data) return <Loading />

  const now = new Date()
  const today = dayKey(now)
  const log = data.logs.find((l) => l.date === today)
  const checked = new Set(data.logs.filter((l) => l.checkedIn).map((l) => l.date))
  const checkedIn = checked.has(today)
  const days = streak(checked, today)
  const mood = headerMood(now.getHours(), checkedIn, days)

  const learned = new Set(data.states.map((s) => s.wordId))
  const own = units.filter((u) => u.lang === study)
  const wordsOf = (id: string) => entries.filter((e) => e.unitId === id)
  const unit = own.find((u) => wordsOf(u.id).some((e) => !learned.has(e.id))) ?? own[own.length - 1]
  const plan = buildPlan({
    lang: study,
    due: data.states.filter((s) => s.due <= now.getTime() && byId.has(s.wordId)).length,
    reviewedToday: data.reviewedToday,
    newToday: (study === 'es' ? log?.newEs : log?.newZh) ?? 0,
    limit: newWordLimits(goal)[study],
    unitId: unit.id,
    unitTotal: wordsOf(unit.id).length,
    unitLearned: wordsOf(unit.id).filter((e) => learned.has(e.id)).length,
    skills: ['grammar', 'reading', 'writing', 'listening'],
    doneSkills: new Set(data.finished.filter((a) => a.wordId === unit.id).map((a) => a.kind.slice(5))),
  })
  const next = plan.find((item) => !item.done) ?? plan[plan.length - 1]

  return (
    <div data-study={study} className="flex flex-col gap-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-3">
          <h1 className="text-2xl font-semibold md:text-3xl">{t(greeting(now.getHours()))}</h1>
          <StudySwitch />
          {mood === 'worried' && <p role="status" className="font-bold">{t('keepStreak')}</p>}
        </div>
        <Mascot lang={study} mood={mood} size={96} />
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-4">
          <Card>
            <div className="flex items-center gap-3">
              <Icon name="streak" size={52} />
              <p>
                <span className="num text-3xl font-bold">{days}</span> <span className="font-bold">{t('streak').toLowerCase()}</span>
                <span className="block text-sm text-text-muted">{t(checkedIn ? 'checkedIn' : 'notCheckedIn')} · <span className="whitespace-nowrap"><span className="num">{log?.xp ?? 0}</span> XP</span></span>
              </p>
              {!checkedIn && <span className="ml-auto"><Mascot lang={study} mood="sleep" size={64} /></span>}
            </div>
            <ol className="mt-3 grid grid-cols-7 gap-1 text-center">
              {weekOf(today).map((day, i) => (
                <li key={day} aria-current={day === today ? 'date' : undefined} className="flex flex-col items-center gap-1">
                  <span className={`text-xs whitespace-nowrap ${day === today ? 'font-extrabold' : 'text-text-muted'}`}>
                    {day === today ? t('todayLabel') : WEEKDAYS[lang][i]}
                  </span>
                  <span className={`num flex size-9 items-center justify-center rounded-full border-2 font-semibold sm:size-11 ${
                    checked.has(day) ? 'border-accent bg-accent text-on-accent' : day === today ? 'border-accent' : 'border-line'
                  }`}>
                    {Number(day.slice(8))}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-center gap-3">
              <Icon name="daily-goal" size={44} />
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={t('dailyGoal')} aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(goal, Math.floor((log?.seconds ?? 0) / 60))}>
                <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, ((log?.seconds ?? 0) / 60 / goal) * 100)}%` }} />
              </div>
              <span className="num font-semibold">{Math.floor((log?.seconds ?? 0) / 60)}/{goal} {t('minutes')}</span>
            </div>
          </Card>

          {checkedIn && MILESTONES.includes(days) && (
            <Card className="flex flex-col items-center gap-2 text-center">
              <Scene name="high-five" />
              <p className="font-extrabold">{t('milestone')}</p>
            </Card>
          )}

          <Card>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="text-xl font-semibold">{t('todayPlan')}</h2>
              <span className="text-sm font-bold text-text-muted">
                <span className="num">{plan.filter((i) => i.done).length}/{plan.length}</span> {t('planProgress')}
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {plan.map((item) => {
                const current = item === next && !item.done
                return (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      className={`flex min-h-16 items-center gap-3 rounded-tile border-2 p-3 ${current ? 'border-accent bg-accent/10' : 'border-line'} ${item.done ? 'opacity-70' : ''}`}
                    >
                      <Icon name={item.icon} size={48} />
                      <span className="min-w-0 flex-1">
                        <span className={`block font-extrabold ${item.done ? 'line-through decoration-2' : ''}`}>
                          {t(item.id === 'review' ? 'planReview' : item.id === 'new' ? 'planNew' : item.id)}
                        </span>
                        <span className="block text-sm text-text-muted">
                          {item.done ? t('statusDone') : `${item.count ? `${item.count} ${t(item.id === 'review' ? 'cards' : 'words')} · ` : ''}~${item.minutes} ${t('minutes')}`}
                        </span>
                      </span>
                      {item.done ? (
                        <span className="pop flex size-8 shrink-0 items-center justify-center rounded-full bg-correct text-on-accent" aria-label={t('statusDone')}>
                          <Check />
                        </span>
                      ) : current ? (
                        <span className="rounded-button bg-accent px-3 py-1 text-sm font-extrabold whitespace-nowrap text-on-accent">{t('start')}</span>
                      ) : (
                        <span className="size-8 shrink-0 rounded-full border-2 border-line" aria-label={t('statusTodo')} />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link to={next.to} className={`${primary} mt-4 w-full text-lg`}>{t('continueLearning')}</Link>
          </Card>
        </div>

        <Card>
          <h2 className="mb-2 text-xl font-semibold">{t('path')}</h2>
          <Roadmap />
        </Card>
      </div>
    </div>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
