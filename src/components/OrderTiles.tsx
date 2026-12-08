import { PinyinUnder } from './PinyinHint'
import { useState } from 'react'
import { shuffle } from '../lib/exercises'
import { sameSentence, tokens } from '../lib/sentences'
import { useSettings } from '../settings'
import { primary } from './button'
import { htmlLang } from './WordCard'

/** Xếp ô chữ thành câu (sắp xếp câu, dịch VI → ES/ZH) */
export default function OrderTiles({ lang, text, words, locked, onCheck }: { lang: 'es' | 'zh'; text: string; words: Set<string>; locked: boolean; onCheck: (correct: boolean, built: string) => void }) {
  const { t } = useSettings()
  const [bank] = useState(() => shuffle(tokens(lang, text, words).map((word, id) => ({ word, id }))))
  const [chosen, setChosen] = useState<number[]>([])
  const word = (id: number) => bank.find((b) => b.id === id)!.word
  const tile = 'min-h-12 min-w-12 rounded-2xl border-2 border-line px-3 text-lg font-bold'
  return (
    <div className="flex flex-col gap-3">
      <div aria-label={t('yourSentence')} role="group" lang={htmlLang(lang)} className="flex min-h-16 flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed border-line p-2">
        {chosen.map((id) => (
          <button key={id} type="button" disabled={locked} className={`${tile} pop bg-accent/15`} onClick={() => setChosen(chosen.filter((c) => c !== id))}>
            {word(id)}
            {lang === 'zh' && <PinyinUnder text={word(id)} small />}
          </button>
        ))}
      </div>
      <div role="group" aria-label={t('wordBank')} lang={htmlLang(lang)} className="flex flex-wrap justify-center gap-2">
        {bank.map(({ word, id }) => (
          <button key={id} type="button" disabled={locked || chosen.includes(id)} className={`${tile} disabled:opacity-30`} onClick={() => setChosen([...chosen, id])}>
            {word}
            {lang === 'zh' && <PinyinUnder text={word} small />}
          </button>
        ))}
      </div>
      {!locked && (
        <button type="button" data-enter className={primary} disabled={chosen.length < bank.length} onClick={() => onCheck(sameSentence(lang, chosen.map(word), text), chosen.map(word).join(lang === 'zh' ? '' : ' '))}>
          {t('check')}
        </button>
      )}
    </div>
  )
}
