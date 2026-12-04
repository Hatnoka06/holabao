import { useState } from 'react'
import { speak } from '../lib/tts'
import { useSettings } from '../settings'
import { Icon } from './Art'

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
        <Icon name="listening" size={big ? 52 : 30} className="chip rounded-full" />
      </button>
      {missing && <span role="alert" className="text-sm">{t('noVoice')}</span>}
    </span>
  )
}
