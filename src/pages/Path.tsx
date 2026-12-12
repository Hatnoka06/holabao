import { Card, Page } from '../components/Page'
import Roadmap from '../components/Roadmap'
import StudySwitch from '../components/StudySwitch'
import { useSettings } from '../settings'

export default function Path() {
  const { t, study } = useSettings()
  return (
    <div data-study={study}>
      <Page title={t('path')} aside={<StudySwitch />}>
        <Card>
          <h2 className="mb-1 text-xl font-semibold">{t(study === 'es' ? 'spanish' : 'chinese')}</h2>
          <p className="mb-2 text-base text-text-muted">{t('draft')}</p>
          <Roadmap detail />
        </Card>
      </Page>
    </div>
  )
}
