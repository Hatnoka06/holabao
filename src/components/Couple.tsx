import { useCallback, useEffect, useRef, useState } from 'react'
import { SCENES, SLEEP, TAPS, TEASE, TOO_MUCH, wordScene, type Act, type Beat, type Who, type Word } from '../lib/coupleScript'
import { shuffle } from '../lib/exercises'
import { pickBackdrop, savedChoice, type Backdrop as Stage, type Look, type Prop, type Situation } from '../lib/wardrobe'
import { useSettings } from '../settings'
import { Mascot, useLook, type Mood } from './Art'
import Backdrop from './Backdrop'

type Actor = { x: number; left: boolean; mood: Mood; walking: boolean; say: string; act: Act | ''; actKey: number; prop?: Prop; dress?: Look }
type Cast = Record<Who, Actor>

const START: Cast = {
  bao: { x: 0.18, left: false, mood: 'hello', walking: false, say: '', act: '', actKey: 0 },
  churro: { x: 0.62, left: true, mood: 'hello', walking: false, say: '', act: '', actKey: 0 },
}
// Bao bước nhỏ nhảy chân sáo; Churro bước dậm chân, nhanh hơn khi đang cáu
const SPEED: Record<Who, number> = { bao: 90, churro: 110 }
const ACT_MS: Record<Act, number> = {
  hop: 900, spin: 900, stomp: 900, kiss: 1300, shiver: 800, gift: 1500, hug: 1600, steam: 1400, eat: 1500, sing: 1600, bow: 1100, sweat: 1300, rain: 2000, snow: 2000, sun: 1800, swim: 1800, bloom: 1600, coin: 1400, fly: 1800, point: 1100, ring: 1200,
  wave: 1200, dance: 1800, clap: 1200, facepalm: 1400, flex: 1300, confused: 1400, idea: 1300, cry: 1600, yawn: 1500, highfive: 1100, nod: 900, strum: 1800, photo: 1000,
}

const quiet = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Câu bạn nói với hai đứa: đổi `key` là diễn ngay cảnh mới, xong thì quay về tự diễn */
export type Cue = { key: number; beats: Beat[] }

/**
 * Sân khấu nhỏ: Bao và Churro tự đi lại, nói chuyện, làm trò, cầm đồ, thay đồ; chạm vào để trêu.
 * `scene`: diễn đúng một cảnh rồi đứng chờ; không có thì tự diễn ngẫu nhiên mãi (mở đầu bằng `intro` nếu có).
 * `stage`: phông nền ('auto' theo giờ và tủ đồ; mặc định không có).
 */
export default function Couple({ sleepy = false, size = 88, scene: given, intro, cue, stage: wanted, situation }: {
  sleepy?: boolean; size?: number; scene?: Beat[]; intro?: Beat[]; cue?: Cue; stage?: Stage | 'auto'; situation?: Situation
}) {
  const { lang } = useSettings()
  // Giữ cảnh đầu tiên: trang vẽ lại không làm cảnh diễn lại từ đầu
  const [scene] = useState(given)
  const [opening] = useState(intro)
  const [cast, setCast] = useState<Cast>(() =>
    sleepy
      ? { bao: { ...START.bao, x: 0.34, mood: 'sleep', say: SLEEP.bao[lang] }, churro: { ...START.churro, x: 0.54, left: true, mood: 'sleep' } }
      : scene
        ? { bao: { ...START.bao, x: 0.22, left: false }, churro: { ...START.churro, x: 0.64, left: true } }
        : START,
  )
  const [bg, setBg] = useState<Stage | undefined>(() => (wanted === 'auto' ? pickBackdrop(new Date(), savedChoice()) : wanted))
  const baseBg = useRef(bg)
  const lookBao = useLook('bao', cast.bao.mood, sleepy ? 'sleep' : situation)
  const lookChurro = useLook('churro', cast.churro.mood, sleepy ? 'sleep' : situation)
  const [walkMs, setWalkMs] = useState<Record<Who, number>>({ bao: 0, churro: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(320)
  useEffect(() => {
    const el = stage.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const watch = new ResizeObserver(() => setWidth(el.clientWidth))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  // Bong bóng mở về phía xa bạn kia; sát mép không đủ chỗ thì mở vào trong và nâng cao lên cho khỏi đè
  const BUBBLE = 210
  const bubbleSide = (who: Who) => {
    const me = cast[who]
    const other = cast[who === 'bao' ? 'churro' : 'bao']
    const left = me.x * (width - size)
    const roomRight = width - left - size * 0.2
    const roomLeft = left + size * 0.8
    let opensRight = other.x < me.x || (other.x === me.x && who === 'churro')
    let flipped = false
    if (opensRight && roomRight < BUBBLE && roomLeft > roomRight) [opensRight, flipped] = [false, true]
    else if (!opensRight && roomLeft < BUBBLE && roomRight > roomLeft) [opensRight, flipped] = [true, true]
    const raise = flipped && !!other.say
    // Không cho bong bóng tràn khỏi sân khấu
    const room = (opensRight ? roomRight : roomLeft) - 6
    return { className: `${opensRight ? 'bubble-l' : 'bubble-r'}${raise ? ' bubble-up' : ''}`, maxWidth: Math.max(110, Math.min(BUBBLE, room)) }
  }
  // Phông có chữ (bảng "你好！/¡Hola!" ở lớp học): sân khấu hẹp thì bong bóng câu dài không né được bảng,
  // nên khi bong bóng chạm chữ thì chữ trên bảng mờ đi (data-covered), bong bóng tắt thì hiện lại
  const speaking = !!cast.bao.say || !!cast.churro.say
  useEffect(() => {
    const el = stage.current
    if (!el || !speaking || typeof requestAnimationFrame === 'undefined' || !el.querySelector('svg.backdrop text')) return
    let frame = 0
    const check = () => {
      const marks = [...el.querySelectorAll('svg.backdrop text')].map((t) => t.getBoundingClientRect())
      const hit = [...el.querySelectorAll('.bubble')].some((node) => {
        const r = node.getBoundingClientRect()
        return marks.some((m) => r.left < m.right + 4 && r.right > m.left - 4 && r.top < m.bottom + 4 && r.bottom > m.top - 4)
      })
      el.toggleAttribute('data-covered', hit)
      frame = requestAnimationFrame(check)
    }
    frame = requestAnimationFrame(check)
    return () => {
      cancelAnimationFrame(frame)
      el.removeAttribute('data-covered')
    }
  }, [speaking, bg])
  const live = useRef(true)
  const castRef = useRef(cast)
  castRef.current = cast

  const patch = useCallback((who: Who, change: Partial<Actor>) => setCast((c) => ({ ...c, [who]: { ...c[who], ...change } })), [])
  const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

  const run = useCallback(
    async (beat: Beat, ticket: { on: boolean }): Promise<void> => {
      if (!live.current || !ticket.on) return
      if ('both' in beat) return void (await Promise.all(beat.both.map((b) => run(b, ticket))))
      if ('wait' in beat) return sleep(beat.wait)
      if ('hold' in beat) return patch(beat.hold, { prop: beat.prop })
      if ('dress' in beat) return patch(beat.dress, { dress: beat.look })
      if ('bg' in beat) return void (baseBg.current !== undefined && setBg(beat.bg))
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
        // Cảnh cũ bị ngắt giữa chừng thì không xoá lời của cảnh mới
        return void (ticket.on && patch(beat.say, { say: '' }))
      }
      if ('act' in beat) {
        patch(beat.act, { act: beat.do, actKey: Date.now() + Math.random() })
        await sleep(ACT_MS[beat.do])
        return void (ticket.on && patch(beat.act, { act: '' }))
      }
      const me = castRef.current[beat.walk]
      const width = stage.current?.clientWidth ?? 320
      const ms = quiet() ? 0 : (Math.abs(beat.to - me.x) * (width - size) * 1000) / (SPEED[beat.walk] * (beat.fast ? 2.2 : 1))
      patch(beat.walk, { x: beat.to, left: beat.to < me.x, walking: ms > 0, ...(beat.mood ? { mood: beat.mood } : {}) })
      setWalkMs((m) => ({ ...m, [beat.walk]: ms }))
      await sleep(ms)
      if (ticket.on) patch(beat.walk, { walking: false })
    },
    [lang, patch, size],
  )

  /** Hết một cảnh: bỏ đồ đang cầm, mặc lại đồ thường, về phông cũ */
  const tidy = useCallback(() => {
    for (const who of ['bao', 'churro'] as const) patch(who, { say: '', act: '', prop: undefined, dress: undefined })
    if (baseBg.current) setBg(baseBg.current)
  }, [patch])

  const opened = useRef(false)
  const [teasing, setTeasing] = useState<{ key: number; beats: Beat[] }>()
  const live2 = cue && cue.key ? cue : teasing
  // Diễn lần lượt các cảnh, nghỉ một chút giữa hai cảnh
  useEffect(() => {
    // Mỗi lần gắn một vé riêng: lần chạy cũ (StrictMode, đổi ngôn ngữ, câu bạn vừa bấm) tự dừng, không diễn chồng
    const ticket = { on: true }
    live.current = true
    if (sleepy) return () => void (live.current = false)
    const play = async (beats: Beat[]) => {
      for (const beat of beats) if (ticket.on) await run(beat, ticket)
    }
    void (async () => {
      if (live2) {
        tidy()
        // Đang ngủ mà bạn gọi thì thức dậy
        for (const who of ['bao', 'churro'] as const) if (castRef.current[who].mood === 'sleep') patch(who, { mood: 'hello' })
        await sleep(120)
        await play(live2.beats)
        if (!ticket.on) return
        await sleep(1400)
        if (!ticket.on) return
        tidy()
        if (scene) return
      } else if (scene) {
        await sleep(250)
        return play(scene)
      } else {
        await sleep(900)
        if (opening && !opened.current) {
          opened.current = true
          await play(opening)
          await sleep(2200)
          tidy()
        }
      }
      while (ticket.on) {
        for (const next of shuffle(SCENES)) {
          await play(next)
          if (!ticket.on) return
          await sleep(1200)
          tidy()
          await sleep(1400)
          if (!ticket.on) return
        }
      }
    })()
    return () => {
      ticket.on = false
      live.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, sleepy, scene, live2?.key])

  // Chọc liên tục trong 4 giây: lần 1–2 bình thường, 3–4 cáu dần, lần 5 bạn kia nhảy vào
  const taps = useRef<Record<Who, { n: number; at: number }>>({ bao: { n: 0, at: 0 }, churro: { n: 0, at: 0 } })
  const tap = (who: Who) => {
    if (sleepy) return patch(who, { say: SLEEP[who][lang], act: 'shiver', actKey: Date.now() })
    const now = Date.now()
    const t = taps.current[who]
    t.n = now - t.at < 4000 ? t.n + 1 : 1
    t.at = now
    if (t.n >= 5) {
      t.n = 0
      return setTeasing({ key: now, beats: TOO_MUCH[who] })
    }
    const pool = t.n >= 3 ? TEASE[who] : TAPS[who]
    const pick = pool[Math.floor(Math.random() * pool.length)]
    patch(who, { say: pick.line[lang], mood: pick.mood, act: pick.act, actKey: now })
    setTimeout(() => live.current && patch(who, { say: '', act: '' }), 2400)
  }

  const looks: Record<Who, Look> = { bao: lookBao, churro: lookChurro }
  return (
    <div ref={stage} className="couple relative w-full select-none [container-type:inline-size]" data-stage={bg} style={{ height: size * 1.3 + (size < 70 ? 86 : 112) }} aria-hidden="true">
      {bg && <Backdrop kind={bg} />}
      <div className="couple-ground" />
      {(['bao', 'churro'] as const).map((who) => {
        const a = cast[who]
        const look = { ...(a.dress ?? looks[who]), prop: a.prop }
        return (
          <div key={who} className="walker absolute bottom-3" data-who={who} data-walking={a.walking || undefined}
            style={{ transform: `translateX(calc(${a.x} * (100cqw - ${size}px)))`, width: size, transitionDuration: `${walkMs[who]}ms` }}>
            {a.say && (
              (() => {
                const b = bubbleSide(who)
                return <p className={`bubble ${b.className}`} style={{ maxWidth: b.maxWidth }} data-who={who}>{a.say}</p>
              })()
            )}
            <button type="button" tabIndex={-1} className="block w-full" onPointerDown={() => tap(who)}>
              <span key={a.actKey} className={`act block ${a.act ? `act-${a.act}` : ''}`}>
                <span className={`face block ${a.left ? 'face-left' : ''}`}>
                  <span className="gait block">
                    <Mascot lang={who === 'bao' ? 'zh' : 'es'} mood={a.mood} size={size} look={look} />
                  </span>
                </span>
                {a.act === 'kiss' && <Hearts n={3} />}
                {a.act === 'gift' && <Hearts n={1} big />}
                {a.act === 'hug' && <Hearts n={2} big />}
                {a.act === 'steam' && <Steam />}
                {a.act === 'eat' && <Crumbs />}
                {(a.act === 'sing' || a.act === 'strum') && <Notes />}
                {a.act === 'sweat' && <Sweat />}
                {(a.act === 'rain' || a.act === 'snow' || a.act === 'bloom' || a.act === 'coin') && <Fall kind={a.act} />}
                {a.act === 'sun' && <Sun />}
                {a.act === 'swim' && <Bubbles />}
                {a.act === 'ring' && <Ring />}
                {(a.act === 'clap' || a.act === 'flex' || a.act === 'highfive' || a.act === 'dance') && <Sparks />}
                {a.act === 'confused' && <Marks text="?" />}
                {a.act === 'facepalm' && <Marks text="…" />}
                {a.act === 'yawn' && <Marks text="z" />}
                {a.act === 'idea' && <Bulb />}
                {a.act === 'cry' && <Tears />}
                {a.act === 'photo' && <Flash />}
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

/** Lấp lánh: vỗ tay, khoe cơ, đập tay, nhảy */
function Sparks() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 20 20" className="fx-spark" style={{ ['--i' as string]: i }}>
          <path d="M10 1 L12 8 L19 10 L12 12 L10 19 L8 12 L1 10 L8 8 Z" fill="var(--c-churro)" stroke="var(--c-outline)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      ))}
    </>
  )
}

/** Dấu hỏi (bối rối), ba chấm (cạn lời), chữ z (ngáp) bay trên đầu */
function Marks({ text }: { text: string }) {
  return (
    <>
      {[0, 1].map((i) => (
        <span key={i} className="fx-mark" style={{ ['--i' as string]: i }}>{text}</span>
      ))}
    </>
  )
}

function Bulb() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 30" className="fx-bulb">
      <path d="M12 2a9 9 0 0 0-5 16.5V22h10v-3.5A9 9 0 0 0 12 2Z" fill="var(--c-churro)" stroke="var(--c-outline)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 25h8M9 28h6" stroke="var(--c-outline)" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 8v6M9.5 11h5" stroke="var(--c-bao)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Tears() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 12 16" className="fx-tear" style={{ ['--i' as string]: i, ['--s' as string]: i % 2 ? 1 : -1 }}>
          <path d="M6 1C4 6 1 8 1 11a5 5 0 0 0 10 0c0-3-3-5-5-10Z" fill="var(--c-tint-sky)" stroke="var(--c-outline)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      ))}
    </>
  )
}

function Flash() {
  return <span className="fx-flash" />
}

function Hearts({ n, big = false }: { n: number; big?: boolean }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 24 22" className={`fx-heart ${big ? 'fx-big' : ''}`} style={{ ['--i' as string]: i }}>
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
        <svg aria-hidden="true" key={i} viewBox="0 0 20 20" className="fx-steam" style={{ ['--i' as string]: i }}>
          <circle cx="10" cy="10" r="7" fill="var(--c-surface)" stroke="var(--c-outline)" strokeWidth="2" />
        </svg>
      ))}
    </>
  )
}

function Crumbs() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 10 10" className="fx-crumb" style={{ ['--i' as string]: i }}>
          <circle cx="5" cy="5" r="4" fill="var(--c-churro)" stroke="var(--c-outline)" strokeWidth="1.5" />
        </svg>
      ))}
    </>
  )
}

function Notes() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 20 24" className="fx-note" style={{ ['--i' as string]: i }}>
          <path d="M8 18V4l9-2v14" fill="none" stroke="var(--c-outline)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="5" cy="18" rx="4" ry="3.2" fill="var(--c-chinese)" stroke="var(--c-outline)" strokeWidth="2" />
          <ellipse cx="14" cy="16" rx="4" ry="3.2" fill="var(--c-spanish)" stroke="var(--c-outline)" strokeWidth="2" />
        </svg>
      ))}
    </>
  )
}

function Sweat() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 16" className="fx-sweat">
      <path d="M6 1C4 6 1 8 1 11a5 5 0 0 0 10 0c0-3-3-5-5-10Z" fill="var(--c-tint-sky)" stroke="var(--c-outline)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

/** Bao và Churro diễn từ đang xem: theo nhóm nghĩa (ăn, ngủ, mưa…), số đếm, hoặc theo loại từ */
export function WordActs({ word, size = 60 }: { word: Word; size?: number }) {
  const [scene] = useState(() => wordScene(word))
  return <Couple size={size} scene={scene} />
}

/** Thứ rơi từ trên xuống quanh linh vật: mưa, tuyết, cánh hoa, tiền xu */
function Fall({ kind }: { kind: 'rain' | 'snow' | 'bloom' | 'coin' }) {
  const shape = {
    rain: <path d="M6 1C4 5 2 7 2 9a4 4 0 0 0 8 0c0-2-2-4-4-8Z" fill="var(--c-tint-sky)" stroke="var(--c-outline)" strokeWidth="1.5" strokeLinejoin="round" />,
    snow: <path d="M6 1v10M1.7 3.5l8.6 5M1.7 8.5l8.6-5" stroke="var(--c-outline)" strokeWidth="1.6" strokeLinecap="round" />,
    bloom: <g stroke="var(--c-outline)" strokeWidth="1.2"><circle cx="6" cy="3" r="2.6" fill="var(--c-blush)" /><circle cx="9" cy="6" r="2.6" fill="var(--c-blush)" /><circle cx="6" cy="9" r="2.6" fill="var(--c-blush)" /><circle cx="3" cy="6" r="2.6" fill="var(--c-blush)" /><circle cx="6" cy="6" r="2" fill="var(--c-churro)" /></g>,
    coin: <g><circle cx="6" cy="6" r="5" fill="var(--c-churro)" stroke="var(--c-outline)" strokeWidth="1.5" /><path d="M6 3.5v5" stroke="var(--c-outline)" strokeWidth="1.4" strokeLinecap="round" /></g>,
  }[kind]
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 12 12" className={`fx-fall fx-${kind}`} style={{ ['--i' as string]: i }}>{shape}</svg>
      ))}
    </>
  )
}

function Sun() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="fx-sun">
      <g stroke="var(--c-outline)" strokeWidth="2.4" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => <path key={deg} d="M20 3v5" transform={`rotate(${deg} 20 20)`} />)}
      </g>
      <circle cx="20" cy="20" r="9" fill="var(--c-churro)" stroke="var(--c-outline)" strokeWidth="2.4" />
    </svg>
  )
}

function Bubbles() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 100 20" className="fx-wave"><path d="M0 12 Q12 4 25 12 T50 12 T75 12 T100 12 V20 H0Z" fill="var(--c-tint-sky)" stroke="var(--c-outline)" strokeWidth="2" /></svg>
      {[0, 1, 2].map((i) => (
        <svg aria-hidden="true" key={i} viewBox="0 0 10 10" className="fx-bubble" style={{ ['--i' as string]: i }}><circle cx="5" cy="5" r="4" fill="none" stroke="var(--c-outline)" strokeWidth="1.4" /></svg>
      ))}
    </>
  )
}

function Ring() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 20" className="fx-ring">
      <path d="M4 4 Q1 10 4 16 M9 6 Q7 10 9 14 M26 4 Q29 10 26 16 M21 6 Q23 10 21 14" fill="none" stroke="var(--c-outline)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
