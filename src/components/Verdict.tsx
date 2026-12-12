import { useEffect, useRef, useState, type ReactNode } from 'react'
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
  const box = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Nhận phím Enter mà không kéo trang xuống; câu hỏi đã trôi khỏi màn hình thì đưa đầu khung câu hỏi về
    next.current?.focus({ preventScroll: true })
    const card = box.current?.closest('section')
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView?.({ block: 'start' })
  }, [])
  return (
    <div ref={box} role="status" className={`verdict flex flex-col gap-2 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-x-4 rounded-2xl border-4 p-3 ${almost ? 'border-churro bg-churro/10' : correct ? 'border-correct bg-correct/10' : 'border-wrong bg-wrong/10'}`}>
      {/* Màn rộng: Bao & Churro bên trái, kết quả bên phải để nút Tiếp tục không bị đẩy xuống dưới mép màn hình */}
      <Couple size={60} scene={scene} />
      <div className="flex min-w-0 flex-col gap-2">
      <p className={`display text-xl font-bold ${correct ? '' : 'shake'}`}>{t(almost ? 'almost' : correct ? 'correct' : 'wrong')}</p>
      {!correct && !noAnswerLabel && children && <p className="text-base font-bold text-text-muted">{t('rightAnswer')}:</p>}
      {children}
      <button ref={next} type="button" data-enter className={primary} onClick={onNext}>{t('next')}</button>
      </div>
    </div>
  )
}
