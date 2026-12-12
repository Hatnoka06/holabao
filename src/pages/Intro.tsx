import { useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Mascot, Scene } from '../components/Art'
import { outline, primary } from '../components/button'
import HanziPad, { HanziDemo } from '../components/HanziPad'
import Loading from '../components/Loading'
import { Card, Page } from '../components/Page'
import Pinyin from '../components/Pinyin'
import { ChoiceQuestion } from '../components/Question'
import Series from '../components/Series'
import Speak, { voiceLang } from '../components/Speak'
import { ES_CONSONANTS, ES_PAIRS, ES_STRESS, ES_VOWELS, type EsSound, FINALS, HAN_VIET, HOW_TO, INITIAL_PAIRS, INITIALS, ORDER_RULES, RADICALS, SANDHI, STROKES, TONE_SETS, TONES, WRITE_CHARS, type Sound } from '../content/intro'
import { finishSkill } from '../lib/db'
import { shuffle } from '../lib/exercises'
import { speak } from '../lib/tts'
import { usePassed } from '../lib/useCurrentUnit'
import { useShortcuts } from '../lib/useShortcuts'
import { useSettings } from '../settings'

/** Phần nhập môn: Cách học (cả hai thứ tiếng), Pinyin và Hán tự (tiếng Trung) */
const INTROS = {
  how: { id: 'how', title: 'howToLearn', lang: undefined },
  pinyin: { id: 'zh.pinyin', title: 'pinyinIntro', lang: 'zh' },
  hanzi: { id: 'zh.hanzi', title: 'hanziIntro', lang: 'zh' },
  sounds: { id: 'es.sounds', title: 'soundsIntro', lang: 'es' },
} as const

export default function Intro() {
  const { part } = useParams()
  const { t, study } = useSettings()
  const passed = usePassed()
  useShortcuts()
  const intro = INTROS[part as keyof typeof INTROS]
  if (!intro) return <Navigate to="/path" replace />
  if (!passed) return <Loading />
  const lang = intro.lang ?? study
  const done = passed.has(intro.id)
  return (
    <div data-study={lang}>
      <Page wide title={t(intro.title)} aside={done ? <span className="rounded-button bg-correct/25 px-3 py-1 font-bold">{t('introDone')}</span> : <Mascot lang={lang} mood="hello" size={56} />}>
        {part === 'how' && <How done={done} />}
        {part === 'pinyin' && <PinyinIntro id={intro.id} done={done} />}
        {part === 'hanzi' && <HanziIntro id={intro.id} done={done} />}
        {part === 'sounds' && <SoundsIntro id={intro.id} done={done} />}
      </Page>
    </div>
  )
}

function Section({ title, help, children }: { title: string; help?: string; children: ReactNode }) {
  return (
    <Card>
      <h2 className="text-xl font-semibold">{title}</h2>
      {help && <p className="mt-1 text-base text-text-muted">{help}</p>}
      <div className="mt-4">{children}</div>
    </Card>
  )
}

/** Chạy bài kiểm tra ngắn cuối phần, hoặc bỏ qua */
function Finish({ id, done, check }: { id: string; done: boolean; check?: () => void }) {
  const { t } = useSettings()
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      {check && <button type="button" className={`${primary} flex-1`} onClick={check}>{t('introCheck')}</button>}
      {!check && !done && <button type="button" className={`${primary} flex-1`} onClick={() => void finishSkill(id, 'intro')}>{t('understood')}</button>}
      {done && <Link to="/path" className={`${outline} flex-1 bg-card`}>{t('path')}</Link>}
    </div>
  )
}

function How({ done }: { done: boolean }) {
  const { lang } = useSettings()
  const [lead, ...rest] = HOW_TO
  return (
    <>
      {/* Bước 1 là nhịp hằng ngày nên đứng riêng, có tranh; các bước sau là danh sách dọc, không xếp lưới ô bằng nhau */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-8">
        <section className="rise flex flex-col gap-3 rounded-card border border-line bg-accent/10 p-5 lg:sticky lg:top-6">
          <Scene name="read-together" size={220} />
          <p className="num font-display text-5xl leading-none text-accent">1</p>
          <h2 className="text-2xl font-extrabold">{lead.title[lang]}</h2>
          <p className="leading-relaxed">{lead.body[lang]}</p>
        </section>
        <ol start={2} className="flex flex-col divide-y divide-line rounded-card border border-line bg-card px-5">
          {rest.map((step, i) => (
            <li key={i} className="flex gap-4 py-4">
              <span className="num w-7 shrink-0 font-display text-2xl leading-tight text-text-muted">{i + 2}</span>
              <span>
                <span className="block text-lg font-extrabold">{step.title[lang]}</span>
                <span className="block text-base leading-relaxed text-text-muted">{step.body[lang]}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:ml-auto lg:w-80">
        <Finish id="how" done={done} />
      </div>
    </>
  )
}

/** Ô âm thanh: chạm để nghe chữ mẫu */
function SoundTile({ sound }: { sound: Sound }) {
  const { lang } = useSettings()
  return (
    <button type="button" onClick={() => speak(sound.hanzi, voiceLang('zh'))} className="flex min-h-11 flex-col items-start gap-0.5 rounded-tile border-2 border-line p-3 text-left hover:border-accent">
      <span className="flex w-full items-baseline gap-2">
        <b className="text-xl">{sound.label}</b>
        <span lang="zh-CN" className="ml-auto text-lg">{sound.hanzi}</span>
        <Pinyin text={sound.pinyin} />
      </span>
      <span className="text-sm text-text-muted">{sound.hint[lang]}</span>
    </button>
  )
}

function PinyinIntro({ id, done }: { id: string; done: boolean }) {
  const { t, lang } = useSettings()
  const [checking, setChecking] = useState(false)
  if (checking) return <PinyinCheck id={id} />
  return (
    <>
      <Section title={t('tones')} help={t('tonesHelp')}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {TONES.map((tone, i) => (
            <li key={tone.label}>
              <button type="button" onClick={() => speak(tone.hanzi, voiceLang('zh'))} className="flex h-full w-full flex-col items-center gap-1 rounded-tile border-2 border-line p-3 text-center hover:border-accent">
                <svg viewBox="0 0 64 48" className={`h-12 w-16 text-tone-${i + 1}`} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
                  <path d={tone.contour} />
                </svg>
                <b className="text-sm">{tone.label}</b>
                <span className={`text-3xl font-bold text-tone-${i + 1}`}>{tone.mark}</span>
                <span lang="zh-CN" className="text-xl">{tone.hanzi} <Pinyin text={tone.pinyin} /></span>
                <span className="text-sm text-text-muted">{tone.hint[lang]}</span>
              </button>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('initials')} help={t('tapToHear')}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{INITIALS.map((s) => <SoundTile key={s.label} sound={s} />)}</div>
      </Section>
      <Section title={t('finals')} help={t('tapToHear')}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{FINALS.map((s) => <SoundTile key={s.label} sound={s} />)}</div>
      </Section>
      <Section title={t('sandhi')}>
        <ul className="flex flex-col gap-3">
          {SANDHI.map((s) => (
            <li key={s.example} className="flex items-center gap-3">
              <Speak text={s.example} lang="zh" />
              <span>
                <span lang="zh-CN" className="text-xl font-bold">{s.example}</span> <span className="font-bold">{s.pinyin}</span>
                <span className="block text-sm text-text-muted">{s.rule[lang]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('listenPractice')} help={t('listenPracticeHelp')}>
        <Finish id={id} done={done} check={() => {
          setChecking(true)
          window.scrollTo?.(0, 0)
        }} />
      </Section>
    </>
  )
}

/** 8 câu nghe thanh + 6 câu nghe phụ âm dễ nhầm */
function PinyinCheck({ id }: { id: string }) {
  const { t } = useSettings()
  const make = () => [
    ...shuffle(TONE_SETS.flatMap((set) => set.map((target) => ({ target, options: set.map((o) => o.pinyin), kind: 'tone' as const })))).slice(0, 8),
    ...shuffle(INITIAL_PAIRS.flatMap((pair) => pair.map((target) => ({ target, options: pair.map((o) => o.pinyin), kind: 'sound' as const })))).slice(0, 6),
  ]
  return (
    <Series unitId={id} lang="zh" skill="intro" make={make} pass={0.8} exit="/intro/pinyin">
      {(item, answer, next) => (
        <ChoiceQuestion lang="zh" options={item.options} correct={item.target.pinyin} answer={answer} next={next}
          prompt={<><h2 className="text-lg font-bold">{t(item.kind === 'tone' ? 'whichTone' : 'whichSound')}</h2><Speak text={item.target.hanzi} lang="zh" big /></>}>
          <p><span lang="zh-CN" className="text-xl font-bold">{item.target.hanzi}</span> <Pinyin text={item.target.pinyin} /></p>
        </ChoiceQuestion>
      )}
    </Series>
  )
}

function HanziIntro({ id, done }: { id: string; done: boolean }) {
  const { t, lang } = useSettings()
  const [checking, setChecking] = useState(false)
  const [char, setChar] = useState<string>(WRITE_CHARS[0])
  if (checking) return <RadicalCheck id={id} />
  return (
    <>
      <Section title={t('basicStrokes')} help={t('tapToAnimate')}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STROKES.map((s) => (
            <li key={s.char + s.name.vi} className="flex flex-col items-center gap-1 text-center">
              <HanziDemo char={s.char} size={96} />
              <b>{s.name[lang]}</b>
              <span className="text-sm text-text-muted">{s.tip[lang]}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('strokeRules')} help={t('tapToAnimate')}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ORDER_RULES.map((r) => (
            <li key={r.char} className="flex flex-col items-center gap-1 text-center">
              <HanziDemo char={r.char} size={96} />
              <span className="text-sm font-bold">{r.rule[lang]}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('tryWriting')}>
        <div className="mb-3 flex flex-wrap gap-2">
          {WRITE_CHARS.map((c) => (
            <button key={c} type="button" lang="zh-CN" aria-pressed={c === char} onClick={() => setChar(c)} className={`size-12 rounded-tile border-2 text-2xl ${c === char ? 'selected border-accent' : 'border-line'}`}>{c}</button>
          ))}
        </div>
        <div className="mx-auto max-w-sm"><HanziPad key={char} char={char} mode="trace" onComplete={() => {}} /></div>
      </Section>
      <Section title={t('radicals')} help={t('radicalsHelp')}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {RADICALS.map((r) => (
            <li key={r.radical} className="flex items-center gap-3 rounded-tile border border-line p-3">
              <span lang="zh-CN" className="hanzi flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-3xl">{r.radical}</span>
              <span className="min-w-0">
                <b>{r.name}</b> · {r.meaning[lang]}
                <span lang="zh-CN" className="block text-lg">{r.examples}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('hanVietTitle')} help={t('hanVietHelp')}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {HAN_VIET.map((w) => (
            <li key={w.hanzi} className="flex items-center gap-3">
              <Speak text={w.hanzi} lang="zh" />
              <span><span lang="zh-CN" className="text-xl font-bold">{w.hanzi}</span> <Pinyin text={w.pinyin} /> <span className="block text-sm">{w.hanViet}</span></span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('finishPart')} help={t('radicalCheckHelp')}>
        <Finish id={id} done={done} check={() => {
          setChecking(true)
          window.scrollTo?.(0, 0)
        }} />
      </Section>
    </>
  )
}

/** Nhìn bộ thủ và chữ ví dụ, chọn nghĩa */
function RadicalCheck({ id }: { id: string }) {
  const { t, lang } = useSettings()
  const make = () => shuffle(RADICALS).slice(0, 8).map((r) => ({
    r,
    options: [r, ...shuffle(RADICALS.filter((o) => o !== r)).slice(0, 3)].map((o) => o.meaning[lang]),
  }))
  return (
    <Series unitId={id} lang="zh" skill="intro" make={make} pass={0.8} exit="/intro/hanzi">
      {({ r, options }, answer, next) => (
        <ChoiceQuestion lang="zh" options={options} correct={r.meaning[lang]} answer={answer} next={next}
          prompt={
            <>
              <h2 className="text-lg font-bold">{t('radicalQuiz')}</h2>
              <p lang="zh-CN" className="hanzi text-6xl">{r.radical}</p>
              <p lang="zh-CN" className="text-xl">{r.examples}</p>
            </>
          }>
          <p><b>{r.name}</b> · {r.meaning[lang]}</p>
        </ChoiceQuestion>
      )}
    </Series>
  )
}

function EsTile({ sound }: { sound: EsSound }) {
  const { lang } = useSettings()
  return (
    <button type="button" onClick={() => speak(sound.word, voiceLang('es'))} className="flex min-h-11 flex-col items-start gap-0.5 rounded-tile border-2 border-line p-3 text-left hover:border-accent">
      <span className="flex w-full items-baseline gap-2">
        <b className="text-xl">{sound.label}</b>
        <span lang="es" className="ml-auto text-lg font-bold">{sound.word}</span>
      </span>
      <span className="text-sm text-text-muted">{sound.hint[lang]}</span>
    </button>
  )
}

function SoundsIntro({ id, done }: { id: string; done: boolean }) {
  const { t, lang } = useSettings()
  const [checking, setChecking] = useState(false)
  if (checking) return <SoundsCheck id={id} />
  return (
    <>
      <Section title={t('vowels')} help={t('vowelsHelp')}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{ES_VOWELS.map((s) => <EsTile key={s.label} sound={s} />)}</div>
      </Section>
      <Section title={t('consonants')} help={t('tapToHear')}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{ES_CONSONANTS.map((s) => <EsTile key={s.label} sound={s} />)}</div>
      </Section>
      <Section title={t('stress')}>
        <ul className="flex flex-col gap-3">
          {ES_STRESS.map((s) => (
            <li key={s.examples} className="flex items-center gap-3">
              <Speak text={s.examples.replace(/-/g, '').toLowerCase()} lang="es" />
              <span>
                <span lang="es" className="text-lg font-bold">{s.examples}</span>
                <span className="block text-sm text-text-muted">{s.rule[lang]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('listenPractice')} help={t('esCheckHelp')}>
        <Finish id={id} done={done} check={() => {
          setChecking(true)
          window.scrollTo?.(0, 0)
        }} />
      </Section>
    </>
  )
}

/** Nghe một từ trong cặp dễ nhầm, chọn đúng cách viết */
function SoundsCheck({ id }: { id: string }) {
  const { t } = useSettings()
  const make = () => shuffle(ES_PAIRS).map((pair) => ({ pair, target: pair[Math.floor(Math.random() * 2)] }))
  return (
    <Series unitId={id} lang="es" skill="intro" make={make} pass={0.8} exit="/intro/sounds">
      {({ pair, target }, answer, next) => (
        <ChoiceQuestion lang="es" options={[...pair]} correct={target} optionLang="es" answer={answer} next={next}
          prompt={<><h2 className="text-lg font-bold">{t('whichWordHeard')}</h2><Speak text={target} lang="es" big /></>}>
          <p lang="es" className="text-xl font-bold">{target}</p>
        </ChoiceQuestion>
      )}
    </Series>
  )
}
