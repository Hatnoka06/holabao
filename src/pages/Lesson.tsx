import ReportIssue from '../components/ReportIssue'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import Locked from '../components/Locked'
import { useUnits } from '../lib/useCurrentUnit'
import { outline, primary } from '../components/button'
import { Mascot } from '../components/Art'
import Couple, { WordActs } from '../components/Couple'
import { LearnToolsButton, LearnToolsPanel, useLearnTools } from '../components/LearnTools'
import { useKeepTop } from '../lib/useKeepTop'
import { PinyinScope, PinyinToggle, PinyinUnder } from '../components/PinyinHint'
import { answerScene, doneScene } from '../lib/coupleScript'
import EsInput from '../components/EsInput'
import Loading from '../components/Loading'
import { Card, Page } from '../components/Page'
import Pinyin from '../components/Pinyin'
import Speak from '../components/Speak'
import UnitNav from '../components/UnitNav'
import WordCard, { htmlLang, Term, useMeaning } from '../components/WordCard'
import { entries, units, type Entry } from '../content'
import { addStudyTime, db, learnWord, recordAttempt } from '../lib/db'
import { buildSteps, reask, shuffle, type Step } from '../lib/exercises'
import { dayKey, newWordLimits } from '../lib/progress'
import { loadResume, useResumable } from '../lib/resume'
import { numberedToMarks } from '../lib/text'
import { gradeTyped, type Graded } from '../lib/feedback'
import { WordWhy } from '../components/Why'
import { useAnswerSound } from '../lib/useAnswerSound'
import { playAnswer } from '../lib/sfx'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

const BATCH = 5

type Saved = { words: Entry[]; practice: boolean; steps: Step[]; index: number; missed: string[]; round?: number }
const lessonKey = (unitId: string) => `lesson.${unitId}`

export default function Lesson() {
  const { unitId } = useParams()
  const { t, lang: ui, goal } = useSettings()
  const unit = units.find((u) => u.id === unitId)
  const { ready, unlocked } = useUnits()
  // Chốt danh sách từ một lần khi mở bài, không đổi giữa chừng
  const [words, setWords] = useState<{ list: Entry[]; practice: boolean }>()

  useEffect(() => {
    let cancelled = false
    setWords(undefined)
    if (!unit) return
    // Đang học dở thì vào lại đúng những từ đó
    const saved = loadResume<Saved>(lessonKey(unit.id))
    if (saved) return setWords({ list: saved.words, practice: saved.practice })
    void (async () => {
      const all = entries.filter((e) => e.unitId === unit.id)
      const learned = new Set((await db.reviewStates.toArray()).map((s) => s.wordId))
      const today = await db.dailyLog.get(dayKey(new Date()))
      const left = newWordLimits(goal)[unit.lang] - ((unit.lang === 'es' ? today?.newEs : today?.newZh) ?? 0)
      const fresh = all.filter((e) => !learned.has(e.id)).slice(0, Math.max(0, Math.min(left, BATCH)))
      if (!cancelled)
        setWords(fresh.length ? { list: fresh, practice: false } : { list: shuffle(all).slice(0, BATCH), practice: true })
    })()
    return () => {
      cancelled = true
    }
  }, [unitId])

  if (!unit) return <Page title="404"><Link to="/path" className={primary}>{t('path')}</Link></Page>
  if (!words || !ready) return <Loading />
  if (!unlocked.has(unit.id)) return <Locked unit={unit} />
  return (
    <div data-study={unit.lang}>
      <Page title={t('vocabulary')} aside={<Mascot lang={unit.lang} mood="hello" size={64} />}>
        <p className="-mt-2 text-text-muted">{unit.title[ui]}</p>
        <UnitNav unitId={unit.id} />
        {words.practice && <p>{t('limitReached')}</p>}
        <Session key={unit.id} unitId={unit.id} words={words.list} practice={words.practice} />
        <ReportIssue key={`r-${unit.id}`} place={`${t('vocabulary')} · ${unit.title[ui]}`} />
      </Page>
    </div>
  )
}

function Session({ unitId, words, practice }: { unitId: string; words: Entry[]; practice: boolean }) {
  const { t, goal } = useSettings()
  const [saved, setSaved] = useResumable<Saved>(
    lessonKey(unitId),
    () => ({ words, practice, steps: buildSteps(words, entries), index: 0, missed: [] }),
    (s) => s.index > 0 && s.index < s.steps.length,
  )
  const { steps, index } = saved
  const missed = new Set(saved.missed)
  const since = useRef(Date.now())
  const wrongOnce = useRef(new Set<string>())
  const wrongRow = useRef(0)
  const [reaction, setReaction] = useState<Reaction>({ shy: false, comfort: false })
  useShortcuts()

  const step = steps[index]

  // Học lại từ đầu: cùng nhóm từ, thứ tự câu và đáp án mới
  const restart = () => {
    wrongOnce.current.clear()
    wrongRow.current = 0
    since.current = Date.now()
    setReaction({ shy: false, comfort: false })
    setSaved((s) => ({ words, practice, steps: buildSteps(words, entries), index: 0, missed: [], round: (s.round ?? 0) + 1 }))
  }

  const advance = () => {
    // Chỉ tính tối đa 60 giây mỗi bước, để bỏ máy đó không được tính là học
    void addStudyTime(Math.min((Date.now() - since.current) / 1000, 60), goal)
    since.current = Date.now()
    if (index + 1 === steps.length) for (const word of words) void learnWord(word.id, word.lang, goal)
    setSaved((s) => ({ ...s, index: s.index + 1 }))
  }

  const answered = (entry: Entry, correct: boolean) => {
    void recordAttempt(entry.id, step.kind, correct, goal)
    wrongRow.current = correct ? 0 : wrongRow.current + 1
    const key = `${step.kind}:${entry.id}`
    setReaction({ shy: !correct && wrongOnce.current.has(key), comfort: wrongRow.current >= 3 })
    if (!correct) wrongOnce.current.add(key)
    if (correct) return
    setSaved((s) => ({ ...s, missed: [...new Set([...s.missed, entry.id])] }))
    // Hỏi lại câu sai ở cuối bài (một lần cho mỗi từ và dạng)
    if (steps.filter((s) => s.kind === step.kind && 'entry' in s && s.entry.id === entry.id).length < 2) setSaved((s) => ({ ...s, steps: [...s.steps, reask(step, entries)] }))
  }

  const tools = useLearnTools()
  // Sang câu mới: nếu đã cuộn xuống phần đáp án thì đưa về đầu câu, khung đứng yên
  const top = useKeepTop(index)

  if (!step)
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 text-center">
          <Couple size={92} scene={doneScene((words.length - missed.size) / words.length)} {...((words.length - missed.size) / words.length >= 0.9 ? { stage: 'party', situation: 'win' } : { stage: 'auto' })} />
          <p className="text-xl font-extrabold">{t('lessonDone')}</p>
          <p>{t('score')}: {words.length - missed.size}/{words.length}</p>
          <button type="button" className={outline} onClick={restart}>{t('redo')}</button>
          <Link to="/" className={primary}>{t('backHome')}</Link>
        </div>
      </Card>
    )

  return (
    <>
      <div className="flex items-center gap-3">
        <div role="progressbar" aria-valuenow={index} aria-valuemin={0} aria-valuemax={steps.length} className="h-3 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full bg-accent transition-[width]" style={{ width: `${(100 * index) / steps.length}%` }} />
        </div>
        <LearnToolsButton open={tools.open} onToggle={tools.toggle} />
        <button type="button" className={outline} onClick={restart}>{t('reset')}</button>
        <Link to="/path" className={outline}>{t('close')}</Link>
      </div>
      {tools.open && <LearnToolsPanel lang={words[0].lang} />}
      <div ref={top} className="scroll-mt-4" />
      <Card key={`${saved.round ?? 0}-${index}`}>
        {step.kind === 'intro' && (
          <div className="flex flex-col gap-4">
            <WordCard entry={step.entry} />
            <WordActs word={{ vi: step.entry.word.vi, en: step.entry.word.en, display: step.entry.display }} />
            <button type="button" data-enter className={primary} onClick={advance}>{t('next')}</button>
          </div>
        )}
        {(step.kind === 'choose' || step.kind === 'listen') && (
          <Choose step={step} onAnswer={answered} onNext={advance} reaction={reaction} />
        )}
        {step.kind === 'type' && <Typing entry={step.entry} onAnswer={answered} onNext={advance} reaction={reaction} />}
        {step.kind === 'match' && <Match words={step.entries} onNext={advance} />}
      </Card>
    </>
  )
}

type Reaction = { shy: boolean; comfort: boolean }

function Feedback({ entry, correct, almost, why, onNext }: { entry: Entry; correct: boolean; almost?: boolean; why?: ReactNode; onNext: () => void; reaction: Reaction }) {
  const { t, lang, show } = useSettings()
  const meaning = useMeaning()
  const [scene] = useState(() => answerScene(correct, { vi: entry.word.vi, en: entry.word.en, display: entry.display }, { almost, lang: entry.lang }))
  useAnswerSound(correct)
  return (
    <div role="status" className={`verdict flex flex-col gap-2 rounded-2xl border-4 p-3 ${almost ? 'border-churro' : correct ? 'border-correct' : 'border-wrong'}`}>
      <Couple size={60} scene={scene} />
      <p className={`display text-xl font-bold ${correct ? '' : 'shake'}`}>{t(almost ? 'almost' : correct ? 'correct' : 'wrong')}</p>
      {!correct && <p className="text-base font-bold text-text-muted">{t('rightAnswer')}:</p>}
      <p className={correct ? '' : 'rounded-xl bg-correct/20 px-3 py-2'}>
        <Term entry={entry} small /> {'pinyin' in entry.word && <Pinyin text={entry.word.pinyin} />}: {meaning(entry)}
      </p>
      {why}
      {show.bridge && entry.word.bridge?.[lang] && (
        <p className="flex items-center gap-2"><Mascot lang={entry.lang} mood="wink" size={44} /> {t('bridge')}: {entry.word.bridge[lang]}</p>
      )}
      <button type="button" data-enter autoFocus className={primary} onClick={onNext}>{t('next')}</button>
    </div>
  )
}

type Answering = { onAnswer: (entry: Entry, correct: boolean) => void; onNext: () => void; reaction: Reaction }

function Choose({ step, onAnswer, onNext, reaction }: Answering & { step: Extract<Step, { options: Entry[] }> }) {
  const { t } = useSettings()
  const meaning = useMeaning()
  const [picked, setPicked] = useState<Entry>()
  const { entry } = step
  return (
    <PinyinScope>
    <div className="flex flex-col gap-4 text-center">
      <h2 className="text-lg font-bold">{t(step.kind === 'listen' ? 'listenChoose' : 'chooseMeaning')}</h2>
      {step.kind === 'listen' ? <Speak text={entry.display} lang={entry.lang} big autoPlay /> : <p><Term entry={entry} /><PinyinUnder text={entry.display} /></p>}
      {step.kind !== 'listen' && <PinyinToggle texts={[entry.display]} />}
      <div className="grid gap-2 sm:grid-cols-2">
        {step.options.map((option, i) => (
          <button
            key={option.id}
            type="button"
            data-key={i + 1}
            disabled={!!picked}
            onClick={() => {
              setPicked(option)
              onAnswer(entry, option.id === entry.id)
            }}
            className={`min-h-14 rounded-2xl border-2 px-3 py-2 text-lg font-bold ${
              picked && option.id === entry.id ? 'border-correct bg-correct/20' : picked?.id === option.id ? 'border-wrong bg-wrong/20' : 'border-line'
            }`}
          >
            {meaning(option)}
          </button>
        ))}
      </div>
      {picked && <Feedback entry={entry} correct={picked.id === entry.id} onNext={onNext} reaction={reaction} why={<WordWhy entry={entry} picked={picked} mode={step.kind === 'listen' ? 'listen' : 'meaning'} />} />}
    </div>
    </PinyinScope>
  )
}

function Typing({ entry, onAnswer, onNext, reaction }: Answering & { entry: Entry }) {
  const { t } = useSettings()
  const meaning = useMeaning()
  const [value, setValue] = useState('')
  const [result, setResult] = useState<boolean>()
  const [graded, setGraded] = useState<Graded>()
  const zh = 'pinyin' in entry.word
  const answer = 'pinyin' in entry.word ? entry.word.pinyin : entry.word.word
  return (
    <form
      className="flex flex-col gap-3 text-center"
      onSubmit={(event) => {
        event.preventDefault()
        if (!value.trim() || result !== undefined) return
        const article = 'article' in entry.word ? entry.word.article : undefined
        const grade = gradeTyped(entry.lang, value, article ? [answer, `${article} ${answer}`] : [answer], article)
        const correct = grade.verdict !== 'wrong'
        setGraded(grade)
        setResult(correct)
        onAnswer(entry, correct)
      }}
    >
      <label htmlFor="typed" className="text-lg font-bold">{t(zh ? 'typePinyin' : 'typeWord')}</label>
      {zh && <Term entry={entry} />}
      <p className="text-xl">{meaning(entry)}</p>
      {zh ? (
        <>
          <input
            id="typed"
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            value={value}
            readOnly={result !== undefined}
            onChange={(e) => setValue(e.target.value)}
            className="min-h-12 rounded-2xl border-2 border-line bg-bg px-4 text-center text-xl"
          />
          <p aria-live="polite" className="min-h-6">{numberedToMarks(value)}</p>
        </>
      ) : (
        <EsInput id="typed" value={value} onChange={setValue} locked={result !== undefined} />
      )}
      {result === undefined ? (
        <button type="submit" className={primary} disabled={!value.trim()}>{t('check')}</button>
      ) : (
        <Feedback entry={entry} correct={result} almost={graded?.verdict === 'almost'} onNext={onNext} reaction={reaction} why={<WordWhy entry={entry} mode="term" note={graded?.note} />} />
      )}
    </form>
  )
}

function Match({ words, onNext }: { words: Entry[]; onNext: () => void }) {
  const { t, lang } = useSettings()
  const meaning = useMeaning()
  const [right] = useState(() => shuffle(words))
  const [picked, setPicked] = useState<string>()
  const [done, setDone] = useState<Set<string>>(new Set())
  const [wrong, setWrong] = useState<string>()
  const button = (id: string, active: boolean) =>
    `min-h-14 rounded-2xl border-2 px-2 py-2 font-bold ${
      done.has(id) ? 'border-correct bg-correct/20' : active ? 'border-accent bg-accent/20' : 'border-line'
    }`
  return (
    <div className="flex flex-col gap-4 text-center">
      <h2 className="text-lg font-bold">{t('matchPairs')}</h2>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-2">
          {words.map((e) => (
            <button key={e.id} type="button" disabled={done.has(e.id)} aria-pressed={picked === e.id} lang={htmlLang(e.lang)} className={`${button(e.id, picked === e.id)} text-xl`} onClick={() => {
              setPicked(e.id)
              setWrong(undefined)
            }}>
              {e.display}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {right.map((e) => (
            <button key={e.id} type="button" disabled={done.has(e.id) || !picked} className={`${button(e.id, false)} ${wrong === e.id ? 'border-wrong' : ''}`} onClick={() => {
              if (picked === e.id) {
                setDone(new Set(done).add(e.id))
                setPicked(undefined)
                playAnswer(true)
              } else {
                setWrong(e.id)
                playAnswer(false)
              }
            }}>
              {meaning(e)}
            </button>
          ))}
        </div>
      </div>
      {wrong && picked && (
        <p role="status" className="rounded-xl bg-correct/20 px-3 py-2">
          {t('wrong')} {t('rightAnswer')}: <b lang={htmlLang(words[0].lang)}>{words.find((e) => e.id === picked)!.display}</b> = {meaning(words.find((e) => e.id === picked)!)}
          <span className="block text-sm">{lang === 'en' ? `“${meaning(words.find((e) => e.id === wrong)!)}” is the meaning of ` : `“${meaning(words.find((e) => e.id === wrong)!)}” là nghĩa của `}<b lang={htmlLang(words[0].lang)}>{words.find((e) => e.id === wrong)!.display}</b>.</span>
        </p>
      )}
      <button type="button" data-enter className={primary} disabled={done.size < words.length} onClick={onNext}>{t('next')}</button>
    </div>
  )
}
