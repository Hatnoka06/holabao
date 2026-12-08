import { useEffect, useRef, useState } from 'react'
import { speak } from '../lib/tts'
import { useSettings } from '../settings'
import { Icon } from './Art'

export const voiceLang = (lang: 'es' | 'zh') => (lang === 'es' ? 'es-ES' : 'zh-CN')

/**
 * Nút loa. `autoPlay`: tự đọc đúng một lần khi câu hiện ra (bài luyện nghe);
 * muốn nghe lại thì bấm nút.
 */
export default function Speak({ text, lang, big, autoPlay }: { text: string; lang: 'es' | 'zh'; big?: boolean; autoPlay?: boolean }) {
  const { t } = useSettings()
  const [missing, setMissing] = useState(false)
  const played = useRef<string>(undefined)
  useEffect(() => {
    if (!autoPlay || played.current === text) return
    played.current = text
    // chờ khung câu hỏi hiện xong rồi mới đọc
    const timer = setTimeout(() => setMissing(!speak(text, voiceLang(lang))), 350)
    return () => {
      clearTimeout(timer)
      played.current = undefined
    }
  }, [autoPlay, text, lang])
  return (
    <span className="inline-flex flex-col items-center">
      <button
        type="button"
        data-speak
        aria-label={`${t('listen')}${big ? '' : `: ${text}`}`}
        onClick={() => setMissing(!speak(text, voiceLang(lang)))}
        className={`flex items-center justify-center rounded-full border-2 border-line ${big ? 'size-20' : 'size-11'}`}
      >
        <Icon name="listening" size={big ? 64 : 40} />
      </button>
      {missing && <span role="alert" className="text-sm">{t('noVoice')}</span>}
    </span>
  )
}
