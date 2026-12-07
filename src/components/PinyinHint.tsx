import { createContext, useContext, useState, type ReactNode } from 'react'
import { hanziPinyin } from '../lib/hanziPinyin'
import { useSettings } from '../settings'
import Pinyin from './Pinyin'

/** Trong một câu hỏi, "Xem pinyin" mở cùng lúc cho đề bài và các đáp án */
const Reveal = createContext<[boolean, (open: boolean) => void] | null>(null)

export function PinyinScope({ children }: { children: ReactNode }) {
  const state = useState(false)
  return <Reveal value={state}>{children}</Reveal>
}

/** Cách hiện pinyin cho chữ Hán ở cấp này: luôn hiện, chạm để hiện, hay ẩn */
export function usePinyinMode(level: number) {
  const { pinyinHelp } = useSettings()
  return pinyinHelp === 'auto' ? (level <= 2 ? 'always' : 'tap') : pinyinHelp
}

/** Pinyin nhỏ dưới chữ Hán trong bài luyện (đề bài, đáp án, ô xếp chữ) */
export function PinyinUnder({ text, small = false }: { text: string; small?: boolean }) {
  const hit = hanziPinyin(text)
  const mode = usePinyinMode(hit?.level ?? 1)
  const scope = useContext(Reveal)
  if (!hit || mode === 'off' || (mode === 'tap' && !scope?.[0])) return null
  return <span className={`block font-normal leading-tight ${small ? 'text-xs' : 'text-base'}`}><Pinyin text={hit.pinyin} /></span>
}

/** Nút "Xem pinyin" khi đang ở chế độ chạm để hiện; tự ẩn nếu không có chữ Hán */
export function PinyinToggle({ texts }: { texts: string[] }) {
  const { t } = useSettings()
  const hits = texts.map(hanziPinyin).filter(Boolean)
  const level = Math.max(1, ...hits.map((h) => h!.level))
  const mode = usePinyinMode(level)
  const scope = useContext(Reveal)
  if (!hits.length || mode !== 'tap' || !scope || scope[0]) return null
  return (
    <button type="button" className="min-h-11 self-center rounded-button border-2 border-dashed border-line px-4 text-sm font-bold text-text-muted" onClick={() => scope[1](true)}>
      {t('showPinyinHint')}
    </button>
  )
}
