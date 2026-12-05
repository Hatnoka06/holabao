import HanziWriter from 'hanzi-writer'
import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../settings'

export type PadMode = 'watch' | 'trace' | 'recall'

/** Hanzi Writer chỉ hiểu #rrggbb và rgb(a), không hiểu color-mix */
export function color(name: string, from: Element, alpha = 1) {
  const hex = getComputedStyle(from).getPropertyValue(name).trim().match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)
  const [r, g, b] = hex ? hex.slice(1).map((h) => parseInt(h, 16)) : [128, 128, 128]
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/**
 * Ô viết chữ Hán theo nét. Nhận ngón tay, bút iPad và chuột;
 * touch-action: none để vẽ không bị cuộn trang.
 */
export default function HanziPad({ char, mode, onComplete }: { char: string; mode: PadMode; onComplete: (mistakes: number) => void }) {
  const { t } = useSettings()
  const box = useRef<HTMLDivElement>(null)
  const done = useRef(onComplete)
  done.current = onComplete
  const [failed, setFailed] = useState(false)
  // Xoay iPad hoặc đổi cỡ cửa sổ thì vẽ lại khung cho vừa
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const target = box.current!
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => setWidth(Math.round(target.clientWidth)))
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const target = box.current!
    target.replaceChildren()
    setFailed(false)
    const size = Math.min(width || target.clientWidth || 300, 460)
    const writer = HanziWriter.create(target, char, {
      width: size,
      height: size,
      padding: 16,
      showCharacter: false,
      showOutline: mode !== 'recall',
      strokeColor: color('--c-text', target),
      outlineColor: color('--c-text', target, 0.18),
      drawingColor: color('--accent', target),
      highlightColor: color('--accent', target),
      drawingWidth: Math.round(size / 14),
      delayBetweenStrokes: 220,
      charDataLoader: (c, onLoad, onError) => {
        fetch(`/hanzi/${encodeURIComponent(c)}.json`)
          .then((r) => r.json())
          .then(onLoad)
          .catch(onError)
      },
      onLoadCharDataError: () => setFailed(true),
    })
    if (mode === 'watch') void writer.loopCharacterAnimation()
    else void writer.quiz({ showHintAfterMisses: mode === 'trace' ? 1 : 3, onComplete: (s) => done.current(s.totalMistakes) })
    return () => {
      writer.cancelQuiz()
      void writer.pauseAnimation()
    }
  }, [char, mode, width])

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div ref={box} role="img" aria-label={`${t('writing')}: ${char}`} className="hanzi-pad aspect-square w-full max-w-[min(460px,max(240px,100dvh_-_340px))] rounded-card border-2 border-line bg-card" />
      {failed && <p role="alert">{t('strokeMissing')}</p>}
    </div>
  )
}

/** Chữ nhỏ hiện sẵn; bấm vào thì chạy hoạt hình thứ tự nét (không lặp, để trang nhiều chữ vẫn nhẹ) */
export function HanziDemo({ char, size = 112 }: { char: string; size?: number }) {
  const { t } = useSettings()
  const box = useRef<HTMLDivElement>(null)
  const writer = useRef<ReturnType<typeof HanziWriter.create>>(undefined)

  useEffect(() => {
    const target = box.current!
    target.replaceChildren()
    writer.current = HanziWriter.create(target, char, {
      width: size,
      height: size,
      padding: 8,
      strokeColor: color('--c-text', target),
      outlineColor: color('--c-text', target, 0.15),
      radicalColor: color('--accent', target),
      delayBetweenStrokes: 260,
      strokeAnimationSpeed: 1.2,
      charDataLoader: (c, onLoad, onError) => {
        fetch(`/hanzi/${encodeURIComponent(c)}.json`).then((r) => r.json()).then(onLoad).catch(onError)
      },
    })
    return () => void writer.current?.pauseAnimation()
  }, [char, size])

  return (
    <button type="button" aria-label={`${t('padWatch')}: ${char}`} onClick={() => void writer.current?.animateCharacter()} className="hanzi-pad shrink-0 rounded-tile border-2 border-line bg-card" style={{ width: size + 4, height: size + 4 }}>
      <div ref={box} aria-hidden="true" />
    </button>
  )
}
