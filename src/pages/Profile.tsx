import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { outline, primary } from '../components/button'
import { Icon, Mascot, Scene } from '../components/Art'
import Loading from '../components/Loading'
import ReportsList from '../components/ReportsList'
import Wardrobe from '../components/Wardrobe'
import Characters from '../components/Characters'
import { Card, Page } from '../components/Page'
import { byId } from '../content'
import { badges } from '../lib/badges'
import { db, exportData } from '../lib/db'
import { addDays, dayKey, streak } from '../lib/progress'
import { useSettings } from '../settings'

async function download() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(await exportData(), null, 2)], { type: 'application/json' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: `holabao-${dayKey(new Date())}.json` })
  link.click()
  URL.revokeObjectURL(url)
}

export default function Profile() {
  const { t, study } = useSettings()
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

  const earned = badges(streak(checked, today), learned.size)
  const xp = data.logs.reduce((sum, l) => sum + l.xp, 0)

  const stats = [
    [t('spanish'), count('es'), 'vocabulary', t('words')],
    [t('chinese'), count('zh'), 'hanzi', t('words')],
    [t('retention'), retention, 'stats', ''],
    [t('weekMinutes'), week, 'daily-goal', t('minutes')],
  ]

  return (
    <Page title={t('profile')}>
      <Card className="flex items-center gap-4 !bg-accent/10">
        <Scene name="greeting" size={140} />
        <div>
          <p className="text-base font-bold text-text-muted">XP</p>
          <p className="num text-5xl leading-none font-bold">{xp}</p>
        </div>
      </Card>
      <Card className="!p-0">
        <dl className="grid grid-cols-2">
          {stats.map(([label, value, icon, unit], i) => (
            <div key={label} className={`flex items-center gap-3 p-4 ${i % 2 ? '' : 'border-r border-line'} ${i < 2 ? 'border-b border-line' : ''}`}>
              <Icon name={String(icon)} size={40} />
              <div className="flex min-w-0 flex-col-reverse">
                <dt className="text-sm leading-snug text-text-muted">{label}</dt>
                <dd className="text-2xl leading-tight font-bold"><span className="num">{value}</span>{unit && <span className="ml-1 text-sm">{unit}</span>}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Card>
      <Card>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">{t('badges')}</h2>
          {earned.some((b) => b.earned) && <Mascot lang={study} mood="proud" size={64} />}
        </div>
        <ul className="grid grid-cols-3 gap-2 text-center text-sm font-bold">
          {earned.map((badge) => (
            <li key={`${badge.kind}${badge.goal}`} className={`flex flex-col items-center gap-1 rounded-tile border-2 p-2 ${badge.earned ? 'border-correct bg-correct/10' : 'border-dashed border-line text-text-muted'}`}>
              <Icon name={badge.kind === 'streak' ? 'streak' : 'vocabulary'} size={48} className={badge.earned ? '' : '[&>*]:opacity-40'} />
              <span><span className="num">{badge.goal}</span> {t(badge.kind === 'streak' ? 'days' : 'words')}</span>
              <span className="sr-only">{t(badge.earned ? 'earned' : 'locked')}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <Characters />
      </Card>
      <Card>
        <Wardrobe days={checked.size} />
      </Card>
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
      <ReportsList />
      <p>{t('localOnly')}</p>
      <button type="button" className={outline} onClick={() => void download()}>{t('exportData')}</button>
      <Link to="/settings" className={primary}><Icon name="settings" size={36} className="mr-2" />{t('settings')}</Link>
    </Page>
  )
}
