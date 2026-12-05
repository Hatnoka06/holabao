import { useState } from 'react'
import { primary } from '../../components/button'
import { ChoiceQuestion, OrderQuestion } from '../../components/Question'
import { Card } from '../../components/Page'
import Sentence, { usePick } from '../../components/Sentence'
import Series, { seriesKey, seriesPlace } from '../../components/Series'
import { htmlLang } from '../../components/WordCard'
import { zhWords } from '../../content'
import type { Unit } from '../../content/schema'
import { recordPractice } from '../../lib/db'
import { grammarItems, type GrammarItem } from '../../lib/exercises'
import { useSettings } from '../../settings'

export default function Grammar({ unit }: { unit: Unit }) {
  const { t, lang: ui, goal } = useSettings()
  const pick = usePick()
  const [practising, setPractising] = useState(false)
  const place = seriesPlace(seriesKey(unit.id, 'grammar'))
  const start = () => {
    setPractising(true)
    window.scrollTo?.(0, 0)
  }
  if (practising)
    return (
      <Series unitId={unit.id} lang={unit.lang} skill="grammar" make={(previous?: GrammarItem[]) => grammarItems(unit, zhWords, previous)} onClose={() => setPractising(false)}>
        {({ point, exercise }, answer, next) => {
          const record = (ok: boolean) => {
            answer(ok)
            void recordPractice('grammar', point.id, ok, goal)
          }
          return exercise.type === 'order' ? (
            <OrderQuestion lang={unit.lang} text={exercise.text} words={zhWords} answer={record} next={next}
              prompt={<><h2 className="text-lg font-bold">{t('orderSentence')}</h2><p className="text-xl">{pick(exercise)}</p></>} />
          ) : (
            <ChoiceQuestion lang={unit.lang} options={exercise.options} correct={exercise.answer} optionLang={htmlLang(unit.lang)} answer={record} next={next}
              prompt={
                <>
                  <h2 className="text-lg font-bold">{t('fillBlank')}</h2>
                  <p lang={htmlLang(unit.lang)} className="text-2xl font-bold">{exercise.before}<span className="mx-1 inline-block min-w-14 border-b-4 border-accent">&nbsp;</span>{exercise.after}</p>
                  <p className="text-text-muted">{pick(exercise)}</p>
                </>
              }>
              <p lang={htmlLang(unit.lang)} className="text-lg font-bold">{exercise.before + exercise.answer + exercise.after}</p>
              <p>{point.title[ui]}</p>
            </ChoiceQuestion>
          )
        }}
      </Series>
    )

  return (
    <>
      <button type="button" className={`${primary} self-start`} onClick={start}>{place ? `${t('resume')} ${place}` : t('practise')}</button>
      {unit.grammar.map((point) => (
        <Card key={point.id}>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">{point.title[ui]}</h2>
            <p className="rounded-2xl bg-accent/15 px-4 py-3 font-bold">{point.pattern}</p>
            <p>{point.explain[ui]}</p>
            {point.examples.map((line) => <Sentence key={line.text} line={line} lang={unit.lang} />)}
            {point.needsReview && <p className="text-sm text-text-muted">{t('draft')}</p>}
          </div>
        </Card>
      ))}
      <button type="button" className={primary} onClick={start}>{place ? `${t('resume')} ${place}` : t('practise')}</button>
    </>
  )
}
