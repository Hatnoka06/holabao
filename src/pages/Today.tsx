import { Link } from 'react-router'
import Mascot from '../components/Mascot'
import { Card, Page } from '../components/Page'
import { greeting } from '../greeting'
import { useSettings } from '../settings'

export default function Today() {
  const { t } = useSettings()
  const { key, mood } = greeting(new Date().getHours())
  return (
    <Page title={t('today')}>
      <Card>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex gap-2">
            <Mascot name="bao" mood={mood} />
            <Mascot name="churro" mood={mood} />
          </div>
          <p className="text-xl font-bold">{t(key)}</p>
          <p>{t('todayEmpty')}</p>
          <Link to="/path" className="flex min-h-11 items-center rounded-2xl bg-primary px-6 font-bold text-ink-on-color">
            {t('seePath')}
          </Link>
        </div>
      </Card>
    </Page>
  )
}
