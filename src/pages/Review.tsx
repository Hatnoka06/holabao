import { Mascot } from '../components/Art'
import { useLiveQuery } from 'dexie-react-hooks'
import { useRef, useState } from 'react'
import { Icon } from '../components/Art'
import Couple, { WordActs } from '../components/Couple'
import { PinyinScope, PinyinToggle, PinyinUnder } from '../components/PinyinHint'
import { reviewDoneScene } from '../lib/coupleScript'
import { primary } from '../components/button'
import Loading from '../components/Loading'
import { Card, Empty, Page } from '../components/Page'
import Speak from '../components/Speak'
import WordCard, { Term, useMeaning } from '../components/WordCard'
import { byId } from '../content'
import { addStudyTime, db, reviewCard, type ReviewState } from '../lib/db'
import { dayKey } from '../lib/progress'
import type { Answer } from '../lib/srs'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

const ANSWERS: Answer[] = ['again', 'hard', 'good', 'easy']

export default function Review() {
  const { t, study } = useSettings()
  const meaning = useMeaning()
  const todayLog = useLiveQuery(async () => (await db.dailyLog.get(dayKey(new Date()))) ?? null)
  const due = useLiveQuery(() => db.reviewStates.where('due').belowOrEqual(Date.now()).sortBy('due'))
  const mistakes = useLiveQuery(() => db.mistakes.toArray())
  useShortcuts()
  if (!due || !mistakes) return <Loading />
  const evening = new Date().getHours() >= 18 && !todayLog?.checkedIn
  const current = due.find((s) => byId.has(s.wordId))

  return (
    <Page task title={t('review')} aside={<Mascot lang={study} mood="proud" size={56} />}>
      {current ? (
        <>
          <p>{t('dueCards')}: {due.length}</p>
          <Flashcard key={`${current.id}-${current.updated_at}`} state={current} />
        </>
      ) : (
        <Empty art={<div className="w-full"><Couple size={84} sleepy={evening} scene={evening ? undefined : reviewDoneScene} stage={evening ? 'night' : 'auto'} /></div>} text={t('noDue')} />
      )}
      {mistakes.length > 0 && (
        <Card>
          <h2 className="mb-2 flex items-center gap-2 text-xl font-semibold"><Icon name="mistakes" size={48} />{t('mistakeBook')}</h2>
          <ul className="flex flex-col gap-2">
            {mistakes.map((m) => {
              const entry = byId.get(m.wordId)
              return (
                entry && (
                  <li key={m.wordId} className="flex items-center justify-between gap-2">
                    <span><Term entry={entry} small /> {meaning(entry)} (×{m.count})</span>
                    <Speak text={entry.display} lang={entry.lang} />
                  </li>
                )
              )
            })}
          </ul>
        </Card>
      )}
    </Page>
  )
}

function Flashcard({ state }: { state: ReviewState }) {
  const { t, goal } = useSettings()
  const meaning = useMeaning()
  const [flipped, setFlipped] = useState(false)
  const since = useRef(Date.now())
  const entry = byId.get(state.wordId)!
  return (
    <PinyinScope>
    <Card>
      <div className="flex flex-col items-center gap-4 text-center">
        {flipped ? (
          <>
            <WordCard entry={entry} />
            <div className="w-full"><WordActs word={{ vi: entry.word.vi, en: entry.word.en, display: entry.display }} /></div>
            <div className="grid w-full grid-cols-4 gap-2">
              {ANSWERS.map((answer, i) => (
                <button key={answer} type="button" data-key={i + 1} className={`${primary} px-1`} onClick={() => {
                  void addStudyTime(Math.min((Date.now() - since.current) / 1000, 60), goal)
                  void reviewCard(state, answer, goal)
                }}>
                  {t(answer)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {state.direction === 'recognize' ? <p><Term entry={entry} /><PinyinUnder text={entry.display} /></p> : <p className="text-3xl font-extrabold">{meaning(entry)}</p>}
            {state.direction === 'recognize' && <PinyinToggle texts={[entry.display]} />}
            <button type="button" data-flip className={primary} onClick={() => setFlipped(true)}>{t('showAnswer')}</button>
          </>
        )}
      </div>
    </Card>
    </PinyinScope>
  )
}
