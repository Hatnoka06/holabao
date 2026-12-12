import { Navigate, useParams } from 'react-router'
import { Mascot } from '../components/Art'
import { Page } from '../components/Page'
import { units } from '../content'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'
import Grammar from './skills/Grammar'
import Listening from './skills/Listening'
import Reading from './skills/Reading'
import Writing from './skills/Writing'
import Test from './skills/Test'
import Speaking from './skills/Speaking'
import Locked from '../components/Locked'
import Loading from '../components/Loading'
import UnitNav from '../components/UnitNav'
import ReportIssue from '../components/ReportIssue'
import { useUnits } from '../lib/useCurrentUnit'

const SKILLS = { grammar: Grammar, reading: Reading, writing: Writing, listening: Listening, speaking: Speaking, test: Test }

export default function Skill() {
  const { unitId, skill } = useParams()
  const { t, lang } = useSettings()
  useShortcuts()
  const { ready, unlocked } = useUnits()
  const unit = units.find((u) => u.id === unitId)
  const View = SKILLS[skill as keyof typeof SKILLS]
  if (!unit || !View) return <Navigate to="/path" replace />
  if (!ready) return <Loading />
  if (!unlocked.has(unit.id)) return <Locked unit={unit} />
  return (
    <div data-study={unit.lang}>
      <Page task title={t(skill === 'test' ? 'unitTest' : (skill as keyof typeof SKILLS))} aside={<Mascot lang={unit.lang} mood="hello" size={56} />}>
        <p className="-mt-2 text-text-muted">{unit.title[lang]}</p>
        <UnitNav unitId={unit.id} />
        <View key={`${unit.id}-${skill}`} unit={unit} />
        <ReportIssue key={`r-${unit.id}-${skill}`} place={`${t(skill === 'test' ? 'unitTest' : (skill as keyof typeof SKILLS))} · ${unit.title[lang]}`} />
      </Page>
    </div>
  )
}
