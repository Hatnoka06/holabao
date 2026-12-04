import HanziWriter from 'hanzi-writer'
import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../settings'

export type PadMode = 'watch' | 'trace' | 'recall'

const color = (name: string, from: Element) => getComputedStyle(from).getPropertyValue(name).trim() || 'currentColor'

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

  useEffect(() => {
    const target = box.current!
    target.replaceChildren()
    setFailed(false)
    const size = Math.min(target.clientWidth || 300, 460)
    const writer = HanziWriter.create(target, char, {
      width: size,
      height: size,
      padding: 16,
      showCharacter: false,
      showOutline: mode !== 'recall',
      strokeColor: color('--c-text', target),
      outlineColor: color('--line', target),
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
  }, [char, mode])

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div ref={box} role="img" aria-label={`${t('writing')}: ${char}`} className="hanzi-pad aspect-square w-full max-w-[460px] rounded-card border-2 border-line bg-card" />
      {failed && <p role="alert">{t('strokeMissing')}</p>}
    </div>
  )
}
