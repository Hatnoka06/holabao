import { useState } from 'react'
import { useSettings } from '../settings'
import { Card } from './Page'
import VoicePanel from './VoicePanel'

/** Nút nhỏ trên thanh bài học: mở chỉnh giọng đọc, tốc độ, pinyin mà không phải rời bài */
export function LearnToolsButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useSettings()
  return (
    <button type="button" aria-expanded={open} aria-label={t('learnTools')} title={t('learnTools')} onClick={onToggle}
      className={`flex size-12 shrink-0 items-center justify-center rounded-button border-2 ${open ? 'selected border-accent' : 'border-line'}`}>
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4Z" />
        <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" />
      </svg>
    </button>
  )
}

export function LearnToolsPanel({ lang }: { lang: 'es' | 'zh' }) {
  const { t } = useSettings()
  return (
    <Card>
      <h2 className="mb-3 text-lg font-bold">{t('learnTools')}</h2>
      <VoicePanel only={lang} />
    </Card>
  )
}

export function useLearnTools() {
  const [open, setOpen] = useState(false)
  return { open, toggle: () => setOpen((o) => !o) }
}
