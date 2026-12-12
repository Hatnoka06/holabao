import { OrderWhy, Why } from '../../components/Why'
import { useState } from 'react'
import { primary } from '../../components/button'
import { Card } from '../../components/Page'
import Pinyin from '../../components/Pinyin'
import { ChoiceQuestion, OrderQuestion } from '../../components/Question'
import { usePick } from '../../components/Sentence'
import Series, { seriesKey, seriesPlace } from '../../components/Series'
import Speak, { voiceLang } from '../../components/Speak'
import { htmlLang, useMeaning } from '../../components/WordCard'
import { entries, zhWords, type Entry } from '../../content'
import type { Unit } from '../../content/schema'
import { recordPractice } from '../../lib/db'
import { shuffle } from '../../lib/exercises'
import { speak } from '../../lib/tts'
import { tokens } from '../../lib/sentences'
import { fold } from '../../lib/text'
import { useSettings } from '../../settings'

/** Như cắt ô chữ nhưng giữ dấu câu để hiển thị */
function displayTokens(lang: 'es' | 'zh', text: string): string[] {
  if (lang === 'es') return text.split(' ')
  return [...text.matchAll(/([^。，！？]+)([。，！？]*)/g)].flatMap(([, words, mark]) => {
    const parts = tokens('zh', words, zhWords)
    return [...parts.slice(0, -1), parts[parts.length - 1] + mark]
  })
}

export default function Reading({ unit }: { unit: Unit }) {
  const { t, lang: ui, show, goal } = useSettings()
  const meaning = useMeaning()
  const pick = usePick()
  const [practising, setPractising] = useState(false)
  const [pinyin, setPinyin] = useState(show.pinyin)
  const [translation, setTranslation] = useState(false)
  const [word, setWord] = useState<Entry>()
  const [which, setWhich] = useState(0)
  const reading = unit.readings[which] ?? unit.readings[0]
  const place = seriesPlace(seriesKey(unit.id, 'reading'))
  const lookup = (token: string) => entries.find((e) => e.lang === unit.lang && fold(e.term) === fold(token))

  if (practising) {
    // Đọc hiểu trước, rồi dịch Việt → ngôn ngữ đang học
    const make = () => [
      ...shuffle(reading.questions).map((question) => ({ kind: 'question' as const, question })),
      ...shuffle(reading.lines.filter((l) => tokens(unit.lang, l.text, zhWords).length > 2)).slice(0, 4).map((line) => ({ kind: 'translate' as const, line })),
    ]
    return (
      <Series unitId={unit.id} lang={unit.lang} skill="reading" make={make} onClose={() => setPractising(false)}>
        {(item, answer, next) => {
          const record = (ok: boolean) => {
            answer(ok)
            void recordPractice(item.kind === 'question' ? 'reading' : 'translate', reading.id, ok, goal)
          }
          if (item.kind === 'translate')
            return (
              <OrderQuestion lang={unit.lang} text={item.line.text} words={zhWords} answer={record} next={next}
                explain={(ok, built) => <OrderWhy lang={unit.lang} text={item.line.text} built={ok ? undefined : built} translation={pick(item.line)} />}
                prompt={<><h2 className="text-lg font-bold">{t('translate')}</h2><p className="text-xl">{pick(item.line)}</p></>} />
            )
          const options = item.question.options.map((o) => o[ui])
          return (
            <ChoiceQuestion lang={unit.lang} options={options} correct={options[item.question.answer]} answer={record} next={next}
              explain={(picked, ok) => (
                <Why>
                  <p>{ok ? (ui === 'en' ? 'Right: the passage says so.' : 'Đúng: đoạn văn có nói điều này.') : ui === 'en' ? `You chose “${picked}”, but the passage says “${options[item.question.answer]}”.` : `Bạn chọn “${picked}”, nhưng đoạn văn nói “${options[item.question.answer]}”.`}</p>
                  <p className="text-base font-bold text-text-muted">{ui === 'en' ? 'The passage, line by line:' : 'Đoạn văn, dịch từng câu:'}</p>
                  {reading.lines.map((l) => (
                    <p key={l.text} className="text-base"><span lang={htmlLang(unit.lang)} className="font-bold">{l.speaker && `${l.speaker}: `}{l.text}</span> · {pick(l)}</p>
                  ))}
                </Why>
              )}
              prompt={
                <>
                  <div lang={htmlLang(unit.lang)} className="rounded-2xl bg-accent/15 p-3 text-left text-lg">{reading.lines.map((l) => <p key={l.text}>{l.speaker && <b>{l.speaker}: </b>}{l.text}</p>)}</div>
                  <h2 className="text-lg font-bold">{item.question.q[ui]}</h2>
                </>
              } />
          )
        }}
      </Series>
    )
  }

  const toggle = (on: boolean) => `min-h-11 rounded-button border-2 px-4 text-sm font-bold ${on ? 'selected border-accent' : 'border-line'}`
  return (
    <>
      {unit.readings.length > 1 && (
        <div role="tablist" className="flex flex-wrap gap-2">
          {unit.readings.map((r, i) => (
            <button key={r.id} type="button" role="tab" aria-selected={i === which} onClick={() => {
              setWhich(i)
              setWord(undefined)
            }} className={`min-h-11 rounded-button border-2 px-4 text-sm font-bold ${i === which ? 'selected border-accent' : 'border-line bg-card'}`}>{r.title[ui]}</button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {unit.lang === 'zh' && <button type="button" aria-pressed={pinyin} className={toggle(pinyin)} onClick={() => setPinyin(!pinyin)}>{t('showPinyin')}</button>}
        <button type="button" aria-pressed={translation} className={toggle(translation)} onClick={() => setTranslation(!translation)}>{t('showTranslation')}</button>
      </div>
      <Card>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">{reading.title[ui]}</h2>
            <Speak text={reading.lines.map((l) => l.text).join(' ')} lang={unit.lang} />
          </div>
          <p className="text-base text-text-muted">{t('tapWord')}</p>
          {reading.lines.map((line) => (
            <div key={line.text}>
              <p lang={htmlLang(unit.lang)} className="flex flex-wrap items-center text-2xl leading-relaxed">
                {line.speaker && <b lang="und" className="mr-2 text-base text-text-muted">{line.speaker}:</b>}
                {displayTokens(unit.lang, line.text).map((token, i) => {
                  // Dấu câu đứng ngoài nút từ
                  const [, before, core, after] = token.match(/^([¿¡]*)(.*?)([.,!?。，！？]*)$/)!
                  const entry = lookup(core)
                  const space = unit.lang === 'es' ? 'mr-1.5' : ''
                  return (
                    <span key={i} className={space}>
                      {before}
                      {entry ? (
                        <button type="button" onClick={() => {
                          setWord(entry)
                          speak(core, voiceLang(unit.lang))
                        }} className={`word -mx-0.5 min-h-11 rounded-md px-0.5 underline decoration-accent decoration-dotted underline-offset-4 ${word?.id === entry.id ? 'bg-accent/20' : ''}`}>
                          {core}
                        </button>
                      ) : (
                        core
                      )}
                      {after}
                    </span>
                  )
                })}
              </p>
              {line.pinyin && pinyin && <p><Pinyin text={line.pinyin} /></p>}
              {translation && <p className="rise text-text-muted">{pick(line)}</p>}
            </div>
          ))}
        </div>
      </Card>
      {word && (
        <div role="status" className="rise sticky bottom-20 z-10 flex items-center gap-3 rounded-card border-2 border-accent bg-card p-3 shadow-lg lg:bottom-4">
          <Speak text={word.display} lang={word.lang} />
          <p className="flex-1">
            <b lang={htmlLang(word.lang)} className="text-xl">{word.display}</b>{' '}
            {'pinyin' in word.word && <Pinyin text={word.word.pinyin} />}
            <br />
            {meaning(word)}
          </p>
          <button type="button" className="min-h-11 min-w-11 rounded-button border-2 border-line font-bold" aria-label={t('close')} onClick={() => setWord(undefined)}>×</button>
        </div>
      )}
      <button type="button" className={primary} onClick={() => {
        setPractising(true)
        window.scrollTo?.(0, 0)
      }}>{place ? `${t('resume')} ${place}` : t('practise')}</button>
    </>
  )
}
