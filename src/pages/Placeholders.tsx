import { Link } from 'react-router'
import { Empty, Page } from '../components/Page'
import { useSettings } from '../settings'

export function Review() {
  const { t } = useSettings()
  return (
    <Page title={t('review')}>
      <Empty mascot="churro" mood="sleep" text={t('reviewEmpty')} />
    </Page>
  )
}

export function Dictionary() {
  const { t } = useSettings()
  return (
    <Page title={t('dictionary')}>
      <Empty mascot="bao" mood="greet" text={t('dictionaryEmpty')} />
    </Page>
  )
}

export function Profile() {
  const { t } = useSettings()
  return (
    <Page title={t('profile')}>
      <Empty mascot="bao" mood="sleep" text={t('profileEmpty')} />
      <Link to="/settings" className="flex min-h-11 items-center justify-center rounded-2xl bg-primary px-6 font-bold text-ink-on-color">
        {t('settings')}
      </Link>
    </Page>
  )
}
