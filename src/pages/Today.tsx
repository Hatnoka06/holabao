import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { outline, primary } from '../components/button'
import Mascot from '../components/Mascot'
import { Card, Page } from '../components/Page'
import { units } from '../content'
import { greeting } from '../greeting'
import { db } from '../lib/db'
import { dayKey, streak } from '../lib/progress'
import { useSettings } from '../settings'

export default function Today() {
  const { t, goal } = useSettings()
  const data = useLiveQuery(async () => {
    const today = dayKey(new Date())
    const logs = await db.dailyLog.toArray()
    return {
      minutes: Math.floor((logs.find((l) => l.date === today)?.seconds ?? 0) / 60),
      checkedIn: logs.some((l) => l.date === today && l.checkedIn),
      streak: streak(new Set(logs.filter((l) => l.checkedIn).map((l) => l.date)), today),
      due: await db.reviewStates.where('due').belowOrEqual(Date.now()).count(),
    }
  })
  if (!data) return null
  const { key, mood } = greeting(new Date().getHours())
  const done = Math.min(1, data.minutes / goal)

  return (
    <Page title={t('today')}>
      <Card>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex gap-2">
            <Mascot name="bao" mood={data.checkedIn ? 'happy' : mood} />
            <Mascot name="churro" mood={data.checkedIn ? 'happy' : mood} />
          </div>
          <p className="text-xl font-bold">{t(key)}</p>
          <div className="relative size-36">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" className="stroke-line" />
              {done > 0 && <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" strokeLinecap="round" className={data.checkedIn ? 'stroke-correct' : 'stroke-primary'} strokeDasharray={`${done * 326.7} 326.7`} />}
            </svg>
            <p className="absolute inset-0 flex flex-col items-center justify-center font-extrabold">
              <span className="text-2xl">{data.minutes}/{goal}</span>
              <span>{t('minutes')}</span>
            </p>
          </div>
          <p className="font-bold">{t(data.checkedIn ? 'checkedIn' : 'notCheckedIn')}</p>
          <p>{t('streak')}: <b>{data.streak}</b></p>
        </div>
      </Card>
      {data.due > 0 && <Link to="/review" className={primary}>{t('startReview')} ({data.due})</Link>}
      {units.map((unit) => (
        <Link key={unit.id} to={`/lesson/${unit.id}`} className={data.due ? outline : primary}>
          {t('learnNew')}: {t(unit.lang === 'es' ? 'spanish' : 'chinese')}
        </Link>
      ))}
    </Page>
  )
}
