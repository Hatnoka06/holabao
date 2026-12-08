import { useState, type ReactNode } from 'react'
import { answerScene, type Word } from '../lib/coupleScript'
import { useSettings } from '../settings'
import { primary } from './button'
import Couple from './Couple'
import { useAnswerSound } from '../lib/useAnswerSound'

/** Phản hồi sau mỗi câu: Bao và Churro diễn theo kết quả (và theo nghĩa của từ), đáp án, nút tiếp */
export default function Verdict({ correct, onNext, word, children }: { lang: 'es' | 'zh'; correct: boolean; onNext: () => void; word?: Word; children?: ReactNode }) {
  const { t } = useSettings()
  const [scene] = useState(() => answerScene(correct, word))
  useAnswerSound(correct)
  return (
    <div role="status" className={`verdict flex flex-col gap-2 rounded-2xl border-4 p-3 ${correct ? 'border-correct' : 'border-wrong'}`}>
      <Couple size={60} scene={scene} />
      <p className={`display text-xl font-bold ${correct ? '' : 'shake'}`}>{t(correct ? 'correct' : 'wrong')}</p>
      {!correct && children && <p className="text-sm font-bold text-text-muted">{t('rightAnswer')}:</p>}
      {children}
      <button type="button" data-enter autoFocus className={primary} onClick={onNext}>{t('next')}</button>
    </div>
  )
}
