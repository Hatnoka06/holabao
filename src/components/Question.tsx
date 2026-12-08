import { useState, type ReactNode } from 'react'
import { shuffle } from '../lib/exercises'
import Options from './Options'
import OrderTiles from './OrderTiles'
import type { Word } from '../lib/coupleScript'
import { PinyinScope, PinyinToggle } from './PinyinHint'
import Verdict from './Verdict'
import { OrderWhy } from './Why'
import { htmlLang } from './WordCard'

type Base = { lang: 'es' | 'zh'; answer: (correct: boolean) => void; next: () => void }

/** Một câu trắc nghiệm; lựa chọn được xáo trộn một lần */
export function ChoiceQuestion({ lang, prompt, options, correct, optionLang, answer, next, word, hanzi, children, explain }: Base & { prompt: ReactNode; options: string[]; correct: string; optionLang?: string; word?: Word; hanzi?: string; children?: ReactNode; explain?: (picked: string, ok: boolean) => ReactNode }) {
  const [mixed] = useState(() => shuffle(options))
  const [result, setResult] = useState<boolean>()
  const [picked, setPicked] = useState<string>()
  return (
    <PinyinScope>
    <div className="flex flex-col gap-4 text-center">
      {prompt}
      {lang === 'zh' && <PinyinToggle texts={[...(hanzi ? [hanzi] : []), ...(optionLang === 'zh-CN' ? mixed : [])]} />}
      <Options options={mixed} lang={optionLang} answer={mixed.indexOf(correct)} onPick={(ok, i) => {
        setResult(ok)
        setPicked(mixed[i])
        answer(ok)
      }} />
      {result !== undefined && (
        <Verdict lang={lang} correct={result} onNext={next} word={word}>
          {!result && <p lang={optionLang} className="rounded-xl bg-correct/20 px-3 py-2 text-xl font-bold">{correct}</p>}
          {children}
          {picked !== undefined && explain?.(picked, result)}
        </Verdict>
      )}
    </div>
    </PinyinScope>
  )
}

/** Một câu xếp ô chữ */
export function OrderQuestion({ lang, prompt, text, words, answer, next, explain }: Base & { prompt: ReactNode; text: string; words: Set<string>; explain?: (ok: boolean, built: string) => ReactNode }) {
  const [result, setResult] = useState<boolean>()
  const [built, setBuilt] = useState('')
  return (
    <PinyinScope>
    <div className="flex flex-col gap-4 text-center">
      {prompt}
      {lang === 'zh' && <PinyinToggle texts={[text]} />}
      <OrderTiles lang={lang} text={text} words={words} locked={result !== undefined} onCheck={(ok, made) => {
        setResult(ok)
        setBuilt(made)
        answer(ok)
      }} />
      {result !== undefined && (
        <Verdict lang={lang} correct={result} onNext={next} noAnswerLabel>
          {explain ? explain(result, built) : <OrderWhy lang={lang} text={text} built={result ? undefined : built} />}
        </Verdict>
      )}
    </div>
    </PinyinScope>
  )
}
