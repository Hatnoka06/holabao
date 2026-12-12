import { useState } from 'react'
import { primary } from '../../components/button'
import { ChoiceQuestion, OrderQuestion } from '../../components/Question'
import { Card } from '../../components/Page'
import { usePick } from '../../components/Sentence'
import GrammarDoc, { GrammarToc } from '../../components/GrammarDoc'
import { Link } from 'react-router'
import Series, { seriesKey, seriesPlace } from '../../components/Series'
import { GenderNote, htmlLang } from '../../components/WordCard'
import { ClozeWhy, OrderWhy } from '../../components/Why'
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
              explain={(ok, built) => <OrderWhy lang={unit.lang} text={exercise.text} built={ok ? undefined : built} translation={pick(exercise)} point={point.id.endsWith('.auto-genero') ? undefined : point} />}
              prompt={<><h2 className="text-lg font-bold">{t('orderSentence')}</h2><p className="text-xl">{pick(exercise)}</p></>} />
          ) : (
            <ChoiceQuestion lang={unit.lang} options={exercise.options} correct={exercise.answer} optionLang={htmlLang(unit.lang)} answer={record} next={next}
              explain={(picked) => {
                const isArticle = /^(el|la|los|las|un|una|unos|unas)$/i.test(exercise.answer)
                const next = exercise.after.trim().split(/\s+/)[0]?.toLowerCase()
                const gender = unit.lang === 'es' && (point.id.endsWith('.auto-genero') || isArticle) ? unit.words.find((w) => w.pos === 'noun' && (w.word === exercise.after.trim() || w.word === next)) : undefined
                const auto = point.id.endsWith('.auto-genero')
                return (
                  <>
                    <ClozeWhy point={auto ? undefined : point} lang={unit.lang} before={exercise.before} after={exercise.after} answer={exercise.answer} picked={picked} translation={pick(exercise)} />
                    {gender && <GenderNote word={gender} />}
                  </>
                )
              }}
              prompt={
                <>
                  <h2 className="text-lg font-bold">{t('fillBlank')}</h2>
                  <p lang={htmlLang(unit.lang)} className="text-2xl font-bold">{exercise.before}<span className="mx-1 inline-block min-w-14 border-b-4 border-accent">&nbsp;</span>{exercise.after}</p>
                  <p className="text-text-muted">{pick(exercise)}</p>
                </>
              } />
          )
        }}
      </Series>
    )

  return (
    <>
      <button type="button" className={`${primary} self-start`} onClick={start}>{place ? `${t('resume')} ${place}` : t('practise')}</button>
      <GrammarToc points={unit.grammar} />
      {unit.grammar.map((point, i) => (
        <Card key={point.id}><GrammarDoc point={point} lang={unit.lang} number={i + 1} /></Card>
      ))}
      <Link to="/grammar" className="flex min-h-11 items-center self-center px-2 font-bold underline">{t('gHandbookAll')}</Link>
      <button type="button" className={primary} onClick={start}>{place ? `${t('resume')} ${place}` : t('practise')}</button>
    </>
  )
}
