import type { QuizItem } from '../lib/exercises'
import { useSettings } from '../settings'
import Pinyin from './Pinyin'
import { PinyinUnder } from './PinyinHint'
import { ChoiceQuestion } from './Question'
import Speak from './Speak'
import { WordWhy } from './Why'
import { htmlLang, Term, useMeaning } from './WordCard'

/** Một câu từ vựng: nhìn từ chọn nghĩa, nhìn nghĩa chọn từ, hoặc nghe chọn nghĩa */
export default function WordQuestion({ item, answer, next }: { item: QuizItem; answer: (correct: boolean) => void; next: () => void }) {
  const { t } = useSettings()
  const meaning = useMeaning()
  const { entry, kind } = item
  const showTerm = kind === 'term'
  return (
    <ChoiceQuestion lang={entry.lang} options={item.options.map((o) => (showTerm ? o.display : meaning(o)))} correct={showTerm ? entry.display : meaning(entry)}
      optionLang={showTerm ? htmlLang(entry.lang) : undefined} answer={answer} next={next}
      explain={(picked) => <WordWhy entry={entry} picked={item.options.find((o) => (showTerm ? o.display : meaning(o)) === picked)} mode={kind === 'term' ? 'term' : kind === 'listen' ? 'listen' : 'meaning'} />} hanzi={kind === 'meaning' ? entry.display : undefined} word={{ vi: entry.word.vi, en: entry.word.en, display: entry.display }}
      prompt={
        <>
          <h2 className="text-lg font-bold lg:text-xl">{t(kind === 'meaning' ? 'whatMeans' : kind === 'term' ? 'whichWord' : 'hearWord')}</h2>
          {kind === 'meaning' && <p><Term entry={entry} /><PinyinUnder text={entry.display} /></p>}
          {kind === 'term' && <p className="text-3xl font-extrabold lg:text-4xl">{meaning(entry)}</p>}
          {kind === 'listen' && <Speak text={entry.display} lang={entry.lang} big autoPlay />}
        </>
      }>
      <p><span lang={htmlLang(entry.lang)} className="text-xl font-bold">{entry.display}</span> {'pinyin' in entry.word && <Pinyin text={entry.word.pinyin} />} · {meaning(entry)}</p>
    </ChoiceQuestion>
  )
}
