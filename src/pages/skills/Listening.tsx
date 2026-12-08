import { ChoiceQuestion } from '../../components/Question'
import { usePick } from '../../components/Sentence'
import Series from '../../components/Series'
import { LineWhy } from '../../components/Why'
import Speak from '../../components/Speak'
import { htmlLang } from '../../components/WordCard'
import type { Sentence, Unit } from '../../content/schema'
import { recordPractice } from '../../lib/db'
import { fresh, shuffle } from '../../lib/exercises'
import { useSettings } from '../../settings'

export default function Listening({ unit }: { unit: Unit }) {
  const { t, goal } = useSettings()
  const pick = usePick()
  const make = (previous: { line: Sentence }[] = []) => {
    const pool: Sentence[] = [...unit.grammar.flatMap((g) => g.examples), ...unit.readings.flatMap((r) => r.lines)]
    const unique = [...new Map(pool.map((s) => [s.vi, s])).values()]
    return fresh(unique, previous.map((p) => p.line.vi), (s) => s.vi).slice(0, 6).map((line) => ({
      line,
      others: shuffle(unique.filter((s) => s.vi !== line.vi)).slice(0, 3),
    }))
  }
  return (
    <Series unitId={unit.id} lang={unit.lang} skill="listening" make={make}>
      {({ line, others }, answer, next) => (
        <ChoiceQuestion lang={unit.lang} options={[line, ...others].map(pick)} correct={pick(line)} next={next}
          answer={(ok) => {
            answer(ok)
            void recordPractice('listening', unit.id, ok, goal)
          }}
          explain={(picked, ok) => <LineWhy lang={unit.lang} text={line.text} pinyin={line.pinyin} translation={pick(line)} picked={picked} right={ok} />}
          prompt={<><h2 className="text-lg font-bold">{t('listenMeaning')}</h2><Speak text={line.text} lang={unit.lang} big autoPlay /></>} />
      )}
    </Series>
  )
}
