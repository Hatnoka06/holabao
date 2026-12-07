import type { ReactNode } from 'react'
import { useSettings } from '../settings'
import { Mascot } from './Art'
import { primary } from './button'

/** Phản hồi sau mỗi câu: linh vật, đáp án, nút tiếp */
export default function Verdict({ lang, correct, onNext, children }: { lang: 'es' | 'zh'; correct: boolean; onNext: () => void; children?: ReactNode }) {
  const { t } = useSettings()
  return (
    <div role="status" className={`verdict flex flex-col gap-2 rounded-2xl border-4 p-3 ${correct ? 'border-correct' : 'border-wrong'}`}>
      <div className={`flex items-center gap-3 ${correct ? '' : 'shake'}`}>
        <span className={correct ? 'burst' : ''}><Mascot lang={lang} mood={correct ? 'happy' : 'sad'} size={64} /></span>
        <p className="display text-xl font-bold">{t(correct ? 'correct' : 'wrong')}</p>
      </div>
      {!correct && children && <p className="text-sm font-bold text-text-muted">{t('rightAnswer')}:</p>}
      {children}
      <button type="button" data-enter autoFocus className={primary} onClick={onNext}>{t('next')}</button>
    </div>
  )
}
