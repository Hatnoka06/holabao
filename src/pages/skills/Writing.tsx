import { gradeTyped, type Graded } from '../../lib/feedback'
import { NoteWhy } from '../../components/Why'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Mascot } from '../../components/Art'
import { outline, primary } from '../../components/button'
import EsInput from '../../components/EsInput'
import HanziPad, { type PadMode } from '../../components/HanziPad'
import { Card } from '../../components/Page'
import Pinyin from '../../components/Pinyin'
import Series from '../../components/Series'
import Speak from '../../components/Speak'
import Verdict from '../../components/Verdict'
import { entries } from '../../content'
import type { Unit } from '../../content/schema'
import { addStudyTime, db, finishSkill, recordPractice } from '../../lib/db'
import { fresh, shuffle } from '../../lib/exercises'
import { dayKey } from '../../lib/progress'
import { useResumable } from '../../lib/resume'
import { checkTyped } from '../../lib/text'
import { useSettings } from '../../settings'
import { usePick } from '../../components/Sentence'

export default function Writing({ unit }: { unit: Unit }) {
  return unit.lang === 'zh' ? <Hanzi unit={unit} /> : <Dictation unit={unit} />
}

const MODES = [
  ['watch', 'padWatch'],
  ['trace', 'padTrace'],
  ['recall', 'padRecall'],
] as const

function Hanzi({ unit }: { unit: Unit & { lang: 'zh' } }) {
  const { t, goal } = useSettings()
  const pick = usePick()
  const chars = [...new Set(unit.words.flatMap((w) => [...w.hanzi]))]
  const [saved, setIndex] = useResumable(`write.${unit.id}`, () => 0)
  const index = saved < chars.length ? saved : 0
  const [mode, setMode] = useState<PadMode>('watch')
  const [mistakes, setMistakes] = useState<number>()
  const [round, setRound] = useState(0)
  const written = useLiveQuery(async () => {
    const today = dayKey(new Date())
    const rows = await db.attempts.filter((a) => a.kind === 'write' && dayKey(new Date(a.at)) === today).toArray()
    return new Set(rows.map((a) => a.wordId))
  })
  const char = chars[index]
  const word = unit.words.find((w) => w.hanzi.includes(char))!

  const choose = (i: number) => {
    setIndex(i)
    setMode('watch')
    setMistakes(undefined)
  }
  const complete = async (count: number) => {
    setMistakes(count)
    await recordPractice('write', `char:${char}`, count <= 2, goal)
    await addStudyTime(30, goal)
    // Viết được 5 chữ khác nhau trong ngày thì tính là xong phần Viết
    const done = new Set([...(written ?? []), `char:${char}`])
    if (done.size >= Math.min(5, chars.length)) await finishSkill(unit.id, 'writing')
  }

  return (
    <>
      <Card>
        <div className="flex flex-col items-center gap-3">
          <p className="text-center">
            <span className="hanzi text-3xl font-bold" lang="zh-CN">{word.hanzi}</span> <Pinyin text={word.pinyin} />: {pick(word)}
          </p>
          <div role="group" aria-label={t('writing')} className="grid w-full grid-cols-3 gap-2">
            {MODES.map(([value, key]) => (
              <button key={value} type="button" aria-pressed={mode === value} onClick={() => {
                setMode(value)
                setMistakes(undefined)
              }} className={`min-h-12 rounded-button border-2 px-2 text-sm font-bold ${mode === value ? 'selected border-accent' : 'border-line'}`}>
                {t(key)}
              </button>
            ))}
          </div>
          <HanziPad key={`${char}-${mode}-${round}`} char={char} mode={mode} onComplete={(n) => void complete(n)} />
          {mistakes !== undefined && (
            <p role="status" className="pop flex items-center gap-2 font-bold">
              <Mascot lang="zh" mood={mistakes <= 2 ? 'happy' : 'shy'} size={56} />
              {mistakes === 0 ? t('writePerfect') : `${t('writeMistakes')}: ${mistakes}`}
            </p>
          )}
          <div className="grid w-full grid-cols-2 gap-2">
            <button type="button" className={outline} onClick={() => {
              setRound((n) => n + 1)
              setMistakes(undefined)
            }}>{t('redo')}</button>
            <button type="button" className={primary} onClick={() => choose((index + 1) % chars.length)}>{t('nextChar')}</button>
          </div>
        </div>
      </Card>
      <Card>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-2">
          {chars.map((c, i) => (
            <li key={c}>
              <button type="button" lang="zh-CN" aria-pressed={i === index} aria-label={written?.has(`char:${c}`) ? `${c} (${t('statusDone')})` : c}
                onClick={() => choose(i)}
                className={`hanzi min-h-12 w-full rounded-2xl border-2 text-2xl ${i === index ? 'selected border-accent' : written?.has(`char:${c}`) ? 'border-correct' : 'border-line'}`}>
                {c}
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}

function Dictation({ unit }: { unit: Unit & { lang: 'es' } }) {
  const make = (previous: { id: string }[] = []) =>
    fresh(entries.filter((e) => e.unitId === unit.id), previous.map((p) => p.id), (e) => e.id)
      .slice(0, 6)
      .map((e) => ({ id: e.id, ...shuffle(e.word.examples)[0] }))
  return (
    <Series unitId={unit.id} lang="es" skill="writing" make={make}>
      {(item, answer, next) => <Dictate item={item} answer={answer} next={next} />}
    </Series>
  )
}

export function Dictate({ item, answer, next }: { item: { id: string; text: string; vi: string; en: string }; answer: (ok: boolean) => void; next: () => void }) {
  const { t, goal } = useSettings()
  const pick = usePick()
  const [value, setValue] = useState('')
  const [result, setResult] = useState<boolean>()
  const [graded, setGraded] = useState<Graded>()
  return (
    <form className="flex flex-col gap-3 text-center" onSubmit={(event) => {
      event.preventDefault()
      if (!value.trim() || result !== undefined) return
      const grade = gradeTyped('es', value, [item.text])
      const correct = grade.verdict !== 'wrong'
      setGraded(grade)
      setResult(correct)
      answer(correct)
      void recordPractice('dictation', item.id, correct, goal)
    }}>
      <label htmlFor="dictation" className="text-lg font-bold">{t('dictation')}</label>
      <Speak text={item.text} lang="es" big autoPlay />
      <EsInput id="dictation" value={value} onChange={setValue} locked={result !== undefined} />
      {result === undefined ? (
        <button type="submit" className={primary} disabled={!value.trim()}>{t('check')}</button>
      ) : (
        <Verdict lang="es" correct={result} almost={graded?.verdict === 'almost'} onNext={next}>
          <p lang="es" className="text-lg font-bold">{item.text}</p>
          <p>{pick(item)}</p>
          <NoteWhy note={graded?.verdict === 'right' ? { vi: 'Bạn nghe và viết chính xác từng chữ, kể cả dấu.', en: 'You heard and wrote every word exactly, accents included.' } : graded?.note} />
        </Verdict>
      )}
    </form>
  )
}
