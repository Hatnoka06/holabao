import { ClozeWhy, OrderWhy } from '../../components/Why'
import { useState } from 'react'
import { Scene } from '../../components/Art'
import { primary } from '../../components/button'
import { Card } from '../../components/Page'
import { ChoiceQuestion, OrderQuestion } from '../../components/Question'
import { usePick } from '../../components/Sentence'
import Series, { seriesKey, seriesPlace } from '../../components/Series'
import { htmlLang } from '../../components/WordCard'
import WordQuestion from '../../components/WordQuestion'
import { entries, zhWords } from '../../content'
import type { Unit } from '../../content/schema'
import { recordAttempt, recordPractice } from '../../lib/db'
import { PASS, testItems, type TestItem } from '../../lib/unlock'
import { usePassed } from '../../lib/useCurrentUnit'
import { useSettings } from '../../settings'

/** Kiểm tra cuối Unit: đạt 80% thì mở Unit sau */
export default function Test({ unit }: { unit: Unit }) {
  const { t, goal } = useSettings()
  const pick = usePick()
  const passed = usePassed()
  const [started, setStarted] = useState(false)
  const make = (previous?: TestItem[]) => testItems(unit, entries.filter((e) => e.unitId === unit.id), entries, zhWords, previous)

  const place = seriesPlace(seriesKey(unit.id, 'test'))
  if (!started)
    return (
      <Card className="flex flex-col items-center gap-3 text-center">
        <Scene name="cheer" size={220} />
        <p className="max-w-md">{t('testIntro')}</p>
        {passed?.has(unit.id) && <p className="rounded-button bg-correct/20 px-3 py-1 font-bold">{t('testDone')}</p>}
        <button type="button" className={`${primary} w-full max-w-xs`} onClick={() => setStarted(true)}>{place ? `${t('resume')} ${place}` : t('testStart')}</button>
      </Card>
    )

  return (
    <Series unitId={unit.id} lang={unit.lang} skill="test" make={make} pass={PASS} onClose={() => setStarted(false)}>
      {(item, answer, next) => {
        const practice = (ok: boolean) => {
          answer(ok)
          void recordPractice('test', unit.id, ok, goal)
        }
        if (item.kind === 'word')
          return (
            <WordQuestion key={item.item.entry.id} item={item.item} next={next} answer={(ok) => {
              answer(ok)
              void recordAttempt(item.item.entry.id, 'test', ok, goal)
            }} />
          )
        if (item.kind === 'order')
          return (
            <OrderQuestion lang={unit.lang} text={item.text} words={zhWords} answer={practice} next={next}
              explain={(ok, built) => <OrderWhy lang={unit.lang} text={item.text} built={ok ? undefined : built} translation={pick(item)} />}
              prompt={<><h2 className="text-lg font-bold">{t('orderSentence')}</h2><p className="text-xl">{pick(item)}</p></>} />
          )
        const { exercise } = item
        return (
          <ChoiceQuestion lang={unit.lang} options={exercise.options} correct={exercise.answer} optionLang={htmlLang(unit.lang)} answer={practice} next={next}
            explain={(picked) => <ClozeWhy point={unit.grammar.find((g) => g.exercises.includes(exercise))} lang={unit.lang} before={exercise.before} after={exercise.after} answer={exercise.answer} picked={picked} translation={pick(exercise)} />}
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
}
