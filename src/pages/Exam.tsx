import { ClozeWhy, LineWhy, OrderWhy, Why } from '../components/Why'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Mascot, Scene } from '../components/Art'
import { outline, primary } from '../components/button'
import { Card, Page } from '../components/Page'
import { ChoiceQuestion, OrderQuestion } from '../components/Question'
import { usePick } from '../components/Sentence'
import Speak from '../components/Speak'
import { htmlLang } from '../components/WordCard'
import WordQuestion from '../components/WordQuestion'
import { entries, units, zhWords } from '../content'
import { addStudyTime, db, recordAttempt, recordPractice } from '../lib/db'
import {
  EXAM_MINUTES, EXAM_PASS, examItems, examRecord, levelOf, levelSlug, parseRecord, pct, scoreExam, SECTIONS, weakest,
  type ExamItem, type ExamResult, type ExamScore,
} from '../lib/exam'
import { useResumable } from '../lib/resume'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

type Run = { items: ExamItem[]; answers: (boolean | undefined)[]; index: number; ends: number; done?: boolean; timeUp?: boolean }

/** Kết quả thi thử đã lưu: lần gần nhất và cao nhất của mỗi cấp */
export function useExamResults() {
  return useLiveQuery(async () => {
    const map = new Map<string, { last: ExamResult; best: ExamResult }>()
    for (const a of await db.attempts.where('kind').equals('exam').sortBy('at')) {
      const parsed = parseRecord(a.wordId, a.at)
      if (!parsed) continue
      const old = map.get(parsed.key)
      map.set(parsed.key, { last: parsed.result, best: old && old.best.total >= parsed.result.total ? old.best : parsed.result })
    }
    return map
  })
}

export default function Exam() {
  const { lang, level } = useParams()
  const { t } = useSettings()
  useShortcuts()
  const own = units.filter((u) => u.lang === lang && levelSlug(levelOf(u)) === level)
  if (!own.length) return <Navigate to="/practice" replace />
  const label = levelOf(own[0])
  return (
    <div data-study={own[0].lang}>
      <Page title={`${t('exam')} ${label}`} aside={<Mascot lang={own[0].lang} mood="determined" size={56} situation="exam" />}>
        <Body key={`${lang}.${level}`} lang={own[0].lang} label={label} make={() => examItems(own, entries, zhWords)} />
      </Page>
    </div>
  )
}

function Body({ lang, label, make }: { lang: 'es' | 'zh'; label: string; make: () => ExamItem[] }) {
  const { t, goal } = useSettings()
  const key = `exam.${lang}.${levelSlug(label)}`
  const results = useExamResults()?.get(key)
  // Nhớ bài đang thi khi chuyển trang; đồng hồ vẫn chạy theo giờ thật
  const [run, setRun] = useResumable<Run | undefined>(`exam.${key}`, () => undefined, (r) => !!r && !r.done)
  const saved = useRef(false)
  const since = useRef(Date.now())

  const finish = (r: Run, timeUp = false): Run => {
    if (!saved.current) {
      saved.current = true
      const score = scoreExam(r.items, r.answers)
      void recordPractice('exam', examRecord(lang, label, score), score.right / score.total >= EXAM_PASS, goal)
    }
    return { ...r, done: true, timeUp }
  }
  const start = () => {
    saved.current = false
    since.current = Date.now()
    const items = make()
    setRun({ items, answers: items.map(() => undefined), index: 0, ends: Date.now() + EXAM_MINUTES * 60_000 })
    window.scrollTo?.(0, 0)
  }

  if (!run)
    return (
      <Card className="flex flex-col items-center gap-3 text-center">
        <Scene name="cheer" size={220} />
        <p className="max-w-md">{t('examIntro')}</p>
        <p className="text-base text-text-muted">{t('examTip')}</p>
        {results && (
          <p className="num flex gap-4 font-bold">
            <span>{t('examLast')}: {results.last.total}%</span>
            <span>{t('examBest')}: {results.best.total}%</span>
          </p>
        )}
        <button type="button" className={`${primary} w-full max-w-xs`} onClick={start}>{t('examStart')}</button>
      </Card>
    )

  if (run.done) return <Result run={run} onRedo={start} onClose={() => setRun(undefined)} />

  const item = run.items[run.index]
  const advance = (ok: boolean | undefined) => {
    void addStudyTime(Math.min((Date.now() - since.current) / 1000, 90), goal)
    since.current = Date.now()
    setRun((r) => {
      if (!r || r.done) return r
      const answers = [...r.answers]
      answers[r.index] = ok
      const next = { ...r, answers, index: r.index + 1 }
      return next.index >= r.items.length ? finish(next) : next
    })
  }
  // Câu trả lời ghi ngay, nút "Tiếp" mới sang câu sau
  const answer = (ok: boolean) => setRun((r) => {
    if (!r) return r
    const answers = [...r.answers]
    answers[r.index] = ok
    return { ...r, answers }
  })
  const next = () => advance(run.answers[run.index])

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-button bg-accent px-3 py-1 text-sm font-bold text-on-accent">{t(item.section)}</span>
        <span className="num text-sm font-bold text-text-muted">{run.index + 1}/{run.items.length}</span>
        <Clock ends={run.ends} onUp={() => setRun((r) => (r && !r.done ? finish(r, true) : r))} />
        <button type="button" className={`${outline} ml-auto`} onClick={() => setRun(undefined)}>{t('close')}</button>
      </div>
      <div role="progressbar" aria-valuenow={run.index} aria-valuemin={0} aria-valuemax={run.items.length} className="h-3 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(100 * run.index) / run.items.length}%` }} />
      </div>
      <Card key={run.index}>
        <Question lang={lang} item={item} next={next} answer={(ok) => {
          answer(ok)
          if (item.kind === 'word') void recordAttempt(item.item.entry.id, 'exam-word', ok, goal)
        }} />
      </Card>
      {run.answers[run.index] === undefined && (
        <button type="button" className="min-h-11 self-center text-sm font-bold text-text-muted underline" onClick={() => advance(undefined)}>{t('examSkip')}</button>
      )}
    </>
  )
}

/** Đồng hồ đếm ngược; báo khi hết giờ */
function Clock({ ends, onUp }: { ends: number; onUp: () => void }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = Math.max(0, Math.ceil((ends - now) / 1000))
  useEffect(() => {
    if (left === 0) onUp()
  }, [left])
  const low = left < 180
  return (
    <span role="timer" aria-live="off" className={`num rounded-button border-2 px-3 py-1 text-sm font-bold ${low ? 'border-wrong text-wrong' : 'border-line'}`}>
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
    </span>
  )
}

function Question({ lang, item, answer, next }: { lang: 'es' | 'zh'; item: ExamItem; answer: (ok: boolean) => void; next: () => void }) {
  const { t, lang: ui } = useSettings()
  const pick = usePick()
  const hl = htmlLang(lang)
  if (item.kind === 'word') return <WordQuestion item={item.item} answer={answer} next={next} />
  if (item.kind === 'sentence')
    return (
      <ChoiceQuestion lang={lang} options={[item.line, ...item.others].map(pick)} correct={pick(item.line)} answer={answer} next={next}
        explain={(picked, ok) => <LineWhy lang={lang} text={item.line.text} pinyin={item.line.pinyin} translation={pick(item.line)} picked={picked} right={ok} />}
        prompt={<><h2 className="text-lg font-bold">{t('listenMeaning')}</h2><Speak text={item.line.text} lang={lang} big autoPlay /></>} />
    )
  if (item.kind === 'question') {
    const options = item.question.options.map((o) => o[ui])
    return (
      <ChoiceQuestion lang={lang} options={options} correct={options[item.question.answer]} answer={answer} next={next}
        explain={() => (
          <Why>
            {item.lines.map((l) => <p key={l.text} className="text-base"><span lang={hl} className="font-bold">{l.speaker && `${l.speaker}: `}{l.text}</span> · {pick(l)}</p>)}
          </Why>
        )}
        prompt={
          <>
            <div lang={hl} className="rounded-2xl bg-accent/15 p-3 text-left text-lg">{item.lines.map((l) => <p key={l.text}>{l.speaker && <b>{l.speaker}: </b>}{l.text}</p>)}</div>
            <h2 className="text-lg font-bold">{item.question.q[ui]}</h2>
          </>
        } />
    )
  }
  if (item.kind === 'order')
    return (
      <OrderQuestion lang={lang} text={item.text} words={zhWords} answer={answer} next={next}
        explain={(ok, built) => <OrderWhy lang={lang} text={item.text} built={ok ? undefined : built} translation={pick(item)} />}
        prompt={<><h2 className="text-lg font-bold">{t('orderSentence')}</h2><p className="text-xl">{pick(item)}</p></>} />
    )
  const { exercise } = item
  return (
    <ChoiceQuestion lang={lang} options={exercise.options} correct={exercise.answer} optionLang={hl} answer={answer} next={next}
      explain={(picked) => <ClozeWhy lang={lang} before={exercise.before} after={exercise.after} answer={exercise.answer} picked={picked} translation={pick(exercise)} />}
      prompt={
        <>
          <h2 className="text-lg font-bold">{t('fillBlank')}</h2>
          <p lang={hl} className="text-2xl font-bold">{exercise.before}<span className="mx-1 inline-block min-w-14 border-b-4 border-accent">&nbsp;</span>{exercise.after}</p>
          <p className="text-text-muted">{pick(exercise)}</p>
        </>
      } />
  )
}

function Result({ run, onRedo, onClose }: { run: Run; onRedo: () => void; onClose: () => void }) {
  const { t } = useSettings()
  const score: ExamScore = scoreExam(run.items, run.answers)
  const total = pct(score)
  const passed = score.right / score.total >= EXAM_PASS
  const weak = weakest(score)
  return (
    <Card>
      <div className="flex flex-col items-center gap-3 text-center">
        <Scene name={passed ? 'celebrate-together' : 'comfort'} size={220} />
        {run.timeUp && <p className="rounded-button bg-wrong/15 px-3 py-1 font-bold">{t('examTimeUp')}</p>}
        <p className="text-xl font-extrabold">{t(passed ? 'examPassed' : 'examFailed')}</p>
        <p className="num text-4xl font-bold">{total}%</p>
        <p className="num text-text-muted">{score.right}/{score.total}</p>
        <ul className="flex w-full max-w-sm flex-col gap-2 text-left">
          {SECTIONS.map((s) => {
            const value = pct(score.sections[s])
            return (
              <li key={s}>
                <div className="flex justify-between font-bold"><span>{t(s)}</span><span className="num">{score.sections[s].right}/{score.sections[s].total}</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-line">
                  <div className={`h-full ${value / 100 >= EXAM_PASS ? 'bg-correct' : 'bg-wrong'}`} style={{ width: `${value}%` }} />
                </div>
              </li>
            )
          })}
        </ul>
        {weak && <p className="rounded-button bg-accent/15 px-3 py-2"><b>{t('examWeak')}:</b> {t(weak)}</p>}
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className={outline} onClick={onRedo}>{t('redo')}</button>
          <button type="button" className={outline} onClick={onClose}>{t('close')}</button>
          <Link to="/practice" className={primary}>{t('practice')}</Link>
        </div>
      </div>
    </Card>
  )
}
