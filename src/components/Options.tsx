import { press } from './button'
import { useState } from 'react'
import { PinyinUnder } from './PinyinHint'

/** Trắc nghiệm: bấm một lần, tô đúng/sai. Phím 1 đến 4 trên máy tính */
export default function Options({ options, answer, onPick, lang }: { options: string[]; answer: number; onPick: (correct: boolean, index: number) => void; lang?: string }) {
  const [picked, setPicked] = useState<number>()
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((option, i) => (
        <button
          key={i}
          type="button"
          lang={lang}
          data-key={i + 1}
          disabled={picked !== undefined}
          onClick={() => {
            setPicked(i)
            onPick(i === answer, i)
          }}
          className={`min-h-14 rounded-2xl border-2 px-3 py-2 text-lg font-bold lg:min-h-16 lg:text-xl ${
            picked !== undefined && i === answer ? 'pop border-correct bg-correct/20' : picked === i ? 'shake border-wrong bg-wrong/20' : `border-line bg-card enabled:hover:border-accent ${press}`
          }`}
        >
          {option}
          {lang === 'zh-CN' && <PinyinUnder text={option} small />}
        </button>
      ))}
    </div>
  )
}
