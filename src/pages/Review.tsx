import { useLiveQuery } from 'dexie-react-hooks'
import { useRef, useState } from 'react'
import { primary } from '../components/button'
import { Card, Empty, Page } from '../components/Page'
import Speak from '../components/Speak'
import WordCard, { Term, useMeaning } from '../components/WordCard'
import { byId } from '../content'
import { addStudyTime, db, reviewCard, type ReviewState } from '../lib/db'
import type { Answer } from '../lib/srs'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

const ANSWERS: Answer[] = ['again', 'hard', 'good', 'easy']

export default function Review() {
  const { t } = useSettings()
  const meaning = useMeaning()
  const due = useLiveQuery(() => db.reviewStates.where('due').belowOrEqual(Date.now()).sortBy('due'))
  const mistakes = useLiveQuery(() => db.mistakes.toArray())
  useShortcuts()
  if (!due || !mistakes) return null
  const current = due.find((s) => byId.has(s.wordId))

  return (
    <Page title={t('review')}>
      {current ? (
        <>
          <p>{t('dueCards')}: {due.length}</p>
          <Flashcard key={`${current.id}-${current.updated_at}`} state={current} />
        </>
      ) : (
        <Empty mascot="churro" mood="sleep" text={t('noDue')} />
      )}
      {mistakes.length > 0 && (
        <Card>
          <h2 className="mb-2 text-xl font-extrabold">{t('mistakeBook')}</h2>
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
    <Card>
      <div className="flex flex-col items-center gap-4 text-center">
        {flipped ? (
          <>
            <WordCard entry={entry} />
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
            {state.direction === 'recognize' ? <Term entry={entry} /> : <p className="text-3xl font-extrabold">{meaning(entry)}</p>}
            <button type="button" data-flip className={primary} onClick={() => setFlipped(true)}>{t('showAnswer')}</button>
          </>
        )}
      </div>
    </Card>
  )
}
