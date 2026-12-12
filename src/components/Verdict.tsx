import { useState, type ReactNode } from 'react'
import { answerScene, type Word } from '../lib/coupleScript'
import { useSettings } from '../settings'
import { primary } from './button'
import Couple from './Couple'
import { useAnswerSound } from '../lib/useAnswerSound'

/** Phản hồi sau mỗi câu: Bao và Churro diễn theo kết quả (và theo nghĩa của từ), đáp án, nút tiếp */
export default function Verdict({ lang, correct, almost, onNext, word, children, noAnswerLabel }: { lang: 'es' | 'zh'; correct: boolean; almost?: boolean; onNext: () => void; word?: Word; children?: ReactNode; noAnswerLabel?: boolean }) {
  const { t } = useSettings()
  const [scene] = useState(() => answerScene(correct, word, { almost, lang }))
  useAnswerSound(correct)
  return (
    <div role="status" className={`verdict rise flex flex-col gap-2 rounded-2xl border-4 p-3 ${almost ? 'border-churro bg-churro/10' : correct ? 'border-correct bg-correct/10' : 'border-wrong bg-wrong/10'}`}>
      <Couple size={60} scene={scene} />
      <p className={`display text-xl font-bold ${correct ? '' : 'shake'}`}>{t(almost ? 'almost' : correct ? 'correct' : 'wrong')}</p>
      {!correct && !noAnswerLabel && children && <p className="text-base font-bold text-text-muted">{t('rightAnswer')}:</p>}
      {children}
      <button type="button" data-enter autoFocus className={primary} onClick={onNext}>{t('next')}</button>
    </div>
  )
}
