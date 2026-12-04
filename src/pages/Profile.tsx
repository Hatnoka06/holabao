import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { outline, primary } from '../components/button'
import { Icon, Scene } from '../components/Art'
import Loading from '../components/Loading'
import { Card, Page } from '../components/Page'
import { byId } from '../content'
import { db, exportData } from '../lib/db'
import { addDays, dayKey } from '../lib/progress'
import { useSettings } from '../settings'

async function download() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(await exportData(), null, 2)], { type: 'application/json' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: `holabao-${dayKey(new Date())}.json` })
  link.click()
  URL.revokeObjectURL(url)
}

export default function Profile() {
  const { t } = useSettings()
  const data = useLiveQuery(async () => ({
    states: await db.reviewStates.toArray(),
    logs: await db.dailyLog.toArray(),
    reviews: await db.attempts.where('at').above(Date.now() - 30 * 86_400_000).filter((a) => a.review).toArray(),
  }))
  if (!data) return <Loading />

  const learned = new Set(data.states.map((s) => s.wordId))
  const count = (lang: string) => [...learned].filter((id) => byId.get(id)?.lang === lang).length
  const retention = data.reviews.length ? `${Math.round((100 * data.reviews.filter((a) => a.correct).length) / data.reviews.length)}%` : '–'
  const today = dayKey(new Date())
  const weekStart = addDays(today, -6)
  const week = Math.floor(data.logs.filter((l) => l.date >= weekStart).reduce((sum, l) => sum + l.seconds, 0) / 60)
  const checked = new Set(data.logs.filter((l) => l.checkedIn).map((l) => l.date))
  // Cột cuối kết thúc vào hôm nay, mỗi cột 7 ngày
  const heat = Array.from({ length: 364 }, (_, i) => addDays(today, i - 363))

  const stats = [
    [`${t('learned')} (${t('spanish')})`, count('es'), 'vocabulary'],
    [`${t('learned')} (${t('chinese')})`, count('zh'), 'hanzi'],
    [t('retention'), retention, 'stats'],
    [t('weekMinutes'), week, 'daily-goal'],
  ]

  return (
    <Page title={t('profile')}>
      <div className="flex justify-center"><Scene name="greeting" size={200} /></div>
      <dl className="grid grid-cols-2 gap-3">
        {stats.map(([label, value, icon]) => (
          <Card key={label}>
            <Icon name={String(icon)} size={40} className="chip rounded-xl" />
            <dt>{label}</dt>
            <dd className="num text-3xl font-bold">{value}</dd>
          </Card>
        ))}
      </dl>
      <Card>
        <h2 className="mb-3 text-xl font-extrabold">{t('heatmap')}</h2>
        <div className="overflow-x-auto" dir="rtl">
          <div className="grid w-max grid-flow-col grid-rows-7 gap-1" dir="ltr" role="img" aria-label={`${t('heatmap')}: ${checked.size}`}>
            {heat.map((day) => (
              <span key={day} title={day} className={`size-3 rounded-sm ${checked.has(day) ? 'bg-correct' : 'bg-line'}`} />
            ))}
          </div>
        </div>
      </Card>
      <p>{t('localOnly')}</p>
      <button type="button" className={outline} onClick={() => void download()}>{t('exportData')}</button>
      <Link to="/settings" className={primary}><Icon name="settings" size={32} className="chip mr-2 rounded-lg" />{t('settings')}</Link>
    </Page>
  )
}
