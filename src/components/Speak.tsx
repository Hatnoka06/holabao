import { useState } from 'react'
import { speak } from '../lib/tts'
import { useSettings } from '../settings'

export const voiceLang = (lang: 'es' | 'zh') => (lang === 'es' ? 'es-ES' : 'zh-CN')

export default function Speak({ text, lang, big }: { text: string; lang: 'es' | 'zh'; big?: boolean }) {
  const { t } = useSettings()
  const [missing, setMissing] = useState(false)
  return (
    <span className="inline-flex flex-col items-center">
      <button
        type="button"
        data-speak
        aria-label={`${t('listen')}${big ? '' : `: ${text}`}`}
        onClick={() => setMissing(!speak(text, voiceLang(lang)))}
        className={`flex items-center justify-center rounded-full border-2 border-line ${big ? 'size-20' : 'size-11'}`}
      >
        <svg viewBox="0 0 24 24" width={big ? 36 : 22} height={big ? 36 : 22} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12" />
        </svg>
      </button>
      {missing && <span role="alert" className="text-sm">{t('noVoice')}</span>}
    </span>
  )
}
