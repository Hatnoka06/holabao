import { Navigate, useParams } from 'react-router'
import { Mascot } from '../components/Art'
import { Page } from '../components/Page'
import { units } from '../content'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'
import Writing from './skills/Writing'

const SKILLS = { writing: Writing }

export default function Skill() {
  const { unitId, skill } = useParams()
  const { t, lang } = useSettings()
  useShortcuts()
  const unit = units.find((u) => u.id === unitId)
  const View = SKILLS[skill as keyof typeof SKILLS]
  if (!unit || !View) return <Navigate to="/path" replace />
  return (
    <div data-study={unit.lang}>
      <Page title={`${t(skill as keyof typeof SKILLS)}: ${unit.title[lang]}`} aside={<Mascot lang={unit.lang} mood="hello" size={56} />}>
        <View key={`${unit.id}-${skill}`} unit={unit} />
      </Page>
    </div>
  )
}
