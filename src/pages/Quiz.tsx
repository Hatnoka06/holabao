import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Mascot } from '../components/Art'
import Loading from '../components/Loading'
import { Empty, Page } from '../components/Page'
import Pinyin from '../components/Pinyin'
import { ChoiceQuestion } from '../components/Question'
import Series from '../components/Series'
import Speak from '../components/Speak'
import { htmlLang, Term, useMeaning } from '../components/WordCard'
import { entries, units, type Entry } from '../content'
import { db, recordAttempt } from '../lib/db'
import { quizItems, type QuizItem } from '../lib/exercises'
import { currentUnit, quizWords } from '../lib/practice'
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
  if (!data) return <Loading />
  const unit = currentUnit(units, entries, study, data.learned)
  const words = quizWords(entries, study, { mode, ...data, unitId: unit?.id })
  return (
    <div data-study={study}>
      <Page title={t(mode === 'mistakes' ? 'mistakesQuiz' : 'quickQuiz')} aside={<Mascot lang={study} mood="determined" size={56} />}>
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
  const { t, goal, study } = useSettings()
  const meaning = useMeaning()
  const [items] = useState(() => quizItems(words, entries))
  return (
    <Series unitId={unitId} lang={study} skill="quiz" items={items} exit="/practice">
      {(item: QuizItem, answer, next) => {
        const { entry, kind } = item
        const record = (ok: boolean) => {
          answer(ok)
          // Câu sai vào Sổ lỗi sai; luyện lỗi sai mà làm đúng thì gỡ khỏi sổ
          void recordAttempt(entry.id, 'quiz', ok, goal).then(() => {
            if (ok && mode === 'mistakes') return db.mistakes.delete(entry.id)
          })
        }
        const showTerm = kind === 'term'
        const options = item.options.map((o) => (showTerm ? o.display : meaning(o)))
        return (
          <ChoiceQuestion key={entry.id} lang={entry.lang} options={options} correct={showTerm ? entry.display : meaning(entry)}
            optionLang={showTerm ? htmlLang(entry.lang) : undefined} answer={record} next={next}
            prompt={
              <>
                <h2 className="text-lg font-bold">{t(kind === 'meaning' ? 'whatMeans' : kind === 'term' ? 'whichWord' : 'hearWord')}</h2>
                {kind === 'meaning' && <p><Term entry={entry} /></p>}
                {kind === 'term' && <p className="text-3xl font-extrabold">{meaning(entry)}</p>}
                {kind === 'listen' && <Speak text={entry.display} lang={entry.lang} big />}
              </>
            }>
            <p><span lang={htmlLang(entry.lang)} className="text-xl font-bold">{entry.display}</span> {'pinyin' in entry.word && <Pinyin text={entry.word.pinyin} />} · {meaning(entry)}</p>
          </ChoiceQuestion>
        )
      }}
    </Series>
  )
}
