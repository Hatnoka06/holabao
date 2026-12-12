import { useLiveQuery } from 'dexie-react-hooks'
import { useSearchParams } from 'react-router'
import { Mascot } from '../components/Art'
import Loading from '../components/Loading'
import { Empty, Page } from '../components/Page'
import Series from '../components/Series'
import WordQuestion from '../components/WordQuestion'
import { entries, type Entry } from '../content'
import { db, recordAttempt, removeWord } from '../lib/db'
import { quizItems, type QuizItem } from '../lib/exercises'
import { quizWords } from '../lib/practice'
import { useCurrentUnit } from '../lib/useCurrentUnit'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

export default function Quiz() {
  const { t, study } = useSettings()
  const [params] = useSearchParams()
  const mode = params.get('mode') === 'mistakes' ? 'mistakes' : 'all'
  useShortcuts()
  const data = useLiveQuery(async () => ({
    learned: new Set((await db.reviewStates.toArray()).map((s) => s.wordId)),
    mistakes: new Set((await db.mistakes.toArray()).map((m) => m.wordId)),
  }))
  const unit = useCurrentUnit()
  if (!data) return <Loading />
  const words = quizWords(entries, study, { mode, ...data, unitId: unit?.id })
  return (
    <div data-study={study}>
      <Page task title={t(mode === 'mistakes' ? 'mistakesQuiz' : 'quickQuiz')} aside={<Mascot lang={study} mood="determined" size={56} situation="exam" />}>
        {words.length === 0 ? (
          <Empty art={<Mascot lang={study} mood="proud" size={112} />} text={t('noMistakes')} />
        ) : (
          <Run key={`${study}-${mode}`} words={words} unitId={unit?.id ?? study} mode={mode} />
        )}
      </Page>
    </div>
  )
}

function Run({ words, unitId, mode }: { words: Entry[]; unitId: string; mode: 'all' | 'mistakes' }) {
  const { goal, study } = useSettings()
  const make = (previous?: QuizItem[]) => quizItems(words, entries, 10, previous)
  return (
    <Series unitId={unitId} lang={study} skill="quiz" make={make} save={`series.quiz.${study}.${mode}`} exit="/practice">
      {(item: QuizItem, answer, next) => (
        <WordQuestion key={item.entry.id} item={item} next={next} answer={(ok) => {
          answer(ok)
          // Câu sai vào Sổ lỗi sai; luyện lỗi sai mà làm đúng thì gỡ khỏi sổ
          void recordAttempt(item.entry.id, 'quiz', ok, goal).then(() => {
            if (ok && mode === 'mistakes') return removeWord('mistakes', item.entry.id)
          })
        }} />
      )}
    </Series>
  )
}
