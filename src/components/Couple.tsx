import { useCallback, useEffect, useRef, useState } from 'react'
import { SCENES, SLEEP, TAPS, type Act, type Beat, type Who } from '../lib/coupleScript'
import { shuffle } from '../lib/exercises'
import { useSettings } from '../settings'
import { Mascot, type Mood } from './Art'

type Actor = { x: number; left: boolean; mood: Mood; walking: boolean; say: string; act: Act | ''; actKey: number }
type Cast = Record<Who, Actor>

const START: Cast = {
  bao: { x: 0.18, left: false, mood: 'hello', walking: false, say: '', act: '', actKey: 0 },
  churro: { x: 0.62, left: true, mood: 'hello', walking: false, say: '', act: '', actKey: 0 },
}
// Bao bước nhỏ nhảy chân sáo; Churro bước dậm chân, nhanh hơn khi đang cáu
const SPEED: Record<Who, number> = { bao: 90, churro: 110 }
const ACT_MS: Record<Act, number> = { hop: 900, spin: 900, stomp: 900, kiss: 1300, shiver: 800, gift: 1500, hug: 1600, steam: 1400 }

const quiet = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Sân khấu nhỏ: Bao và Churro tự đi lại, nói chuyện, làm trò; chạm vào để trêu */
export default function Couple({ sleepy = false, size = 88 }: { sleepy?: boolean; size?: number }) {
  const { lang } = useSettings()
  const [cast, setCast] = useState<Cast>(() =>
    sleepy
      ? { bao: { ...START.bao, x: 0.34, mood: 'sleep', say: SLEEP.bao[lang] }, churro: { ...START.churro, x: 0.54, left: true, mood: 'sleep' } }
      : START,
  )
  const [walkMs, setWalkMs] = useState<Record<Who, number>>({ bao: 0, churro: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const live = useRef(true)
  const castRef = useRef(cast)
  castRef.current = cast

  const patch = useCallback((who: Who, change: Partial<Actor>) => setCast((c) => ({ ...c, [who]: { ...c[who], ...change } })), [])
  const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

  const run = useCallback(
    async (beat: Beat): Promise<void> => {
      if (!live.current) return
      if ('both' in beat) return void (await Promise.all(beat.both.map(run)))
      if ('wait' in beat) return sleep(beat.wait)
      if ('is' in beat) return patch(beat.mood, { mood: beat.is })
      if ('face' in beat) {
        const me = castRef.current[beat.face]
        const left = beat.to === 'left' ? true : beat.to === 'right' ? false : castRef.current[beat.to].x < me.x
        return patch(beat.face, { left })
      }
      if ('say' in beat) {
        const text = beat.line[lang]
        patch(beat.say, { say: text, ...(beat.mood ? { mood: beat.mood } : {}) })
        await sleep(beat.ms ?? Math.max(1800, text.length * 70))
        return patch(beat.say, { say: '' })
      }
      if ('act' in beat) {
        patch(beat.act, { act: beat.do, actKey: Date.now() })
        await sleep(ACT_MS[beat.do])
        return patch(beat.act, { act: '' })
      }
      const me = castRef.current[beat.walk]
      const width = stage.current?.clientWidth ?? 320
      const ms = quiet() ? 0 : (Math.abs(beat.to - me.x) * (width - size) * 1000) / SPEED[beat.walk]
      patch(beat.walk, { x: beat.to, left: beat.to < me.x, walking: ms > 0, ...(beat.mood ? { mood: beat.mood } : {}) })
      setWalkMs((m) => ({ ...m, [beat.walk]: ms }))
      await sleep(ms)
      patch(beat.walk, { walking: false })
    },
    [lang, patch, size],
  )

  // Diễn lần lượt các cảnh, nghỉ một chút giữa hai cảnh
  useEffect(() => {
    // Mỗi lần gắn một vé riêng: lần chạy cũ (StrictMode, đổi ngôn ngữ) tự dừng, không diễn chồng
    const ticket = { on: true }
    live.current = true
    if (sleepy) return () => void (live.current = false)
    void (async () => {
      await sleep(900)
      while (ticket.on) {
        for (const scene of shuffle(SCENES)) {
          for (const beat of scene) if (ticket.on) await run(beat)
          await sleep(2600)
          if (!ticket.on) return
        }
      }
    })()
    return () => {
      ticket.on = false
      live.current = false
    }
  }, [run, sleepy])

  const tap = (who: Who) => {
    if (sleepy) return patch(who, { say: SLEEP[who][lang], act: 'shiver', actKey: Date.now() })
    const pick = TAPS[who][Math.floor(Math.random() * TAPS[who].length)]
    patch(who, { say: pick.line[lang], mood: pick.mood, act: pick.act, actKey: Date.now() })
    setTimeout(() => live.current && patch(who, { say: '', act: '' }), 2400)
  }

  return (
    <div ref={stage} className="couple relative h-[200px] w-full select-none" aria-hidden="true">
      <div className="couple-ground" />
      {(['bao', 'churro'] as const).map((who) => {
        const a = cast[who]
        return (
          <div key={who} className="walker absolute bottom-3" data-who={who} data-walking={a.walking || undefined}
            style={{ left: `calc(${a.x} * (100% - ${size}px))`, width: size, transitionDuration: `${walkMs[who]}ms` }}>
            {a.say && (
              <p className={`bubble ${a.x > 0.55 ? 'bubble-r' : 'bubble-l'}`} data-who={who}>{a.say}</p>
            )}
            <button type="button" tabIndex={-1} className="block w-full" onPointerDown={() => tap(who)}>
              <span key={a.actKey} className={`act block ${a.act ? `act-${a.act}` : ''}`}>
                <span className={`face block ${a.left ? 'face-left' : ''}`}>
                  <span className="gait block">
                    <Mascot lang={who === 'bao' ? 'zh' : 'es'} mood={a.mood} size={size} />
                  </span>
                </span>
                {a.act === 'kiss' && <Hearts n={3} />}
                {a.act === 'gift' && <Hearts n={1} big />}
                {a.act === 'hug' && <Hearts n={2} big />}
                {a.act === 'steam' && <Steam />}
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

function Hearts({ n, big = false }: { n: number; big?: boolean }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 24 22" className={`fx-heart ${big ? 'fx-big' : ''}`} style={{ ['--i' as string]: i }}>
          <path d="M12 6C10 1 2 2 3 9c1 5 9 10 9 10s8-5 9-10c1-7-7-8-9-3Z" fill="var(--c-blush)" stroke="var(--c-outline)" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      ))}
    </>
  )
}

function Steam() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="fx-steam" style={{ ['--i' as string]: i }}>
          <circle cx="10" cy="10" r="7" fill="var(--c-surface)" stroke="var(--c-outline)" strokeWidth="2" />
        </svg>
      ))}
    </>
  )
}
