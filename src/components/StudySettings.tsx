import { useEffect, useState } from 'react'
import { BOOST, GOALS, newWordLimits } from '../lib/progress'
import { RATES, setVoice, speak, voiceKey, voicesFor, pickVoice, type VoiceLang } from '../lib/tts'
import { useSettings, type Show } from '../settings'
import { read, write } from '../storage'
import { outline } from './button'
import Choice from './Choice'
import { Card } from './Page'

const SHOW: [keyof Show, 'vietnamese' | 'english' | 'showPinyin' | 'hanViet' | 'twin' | 'bridge' | 'esPron'][] = [
  ['vi', 'vietnamese'], ['en', 'english'], ['pinyin', 'showPinyin'], ['hanViet', 'hanViet'], ['twin', 'twin'], ['bridge', 'bridge'], ['esPron', 'esPron'],
]

function useVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  useEffect(() => {
    if (!('speechSynthesis' in globalThis)) return
    const load = () => setVoices(speechSynthesis.getVoices())
    load()
    speechSynthesis.addEventListener('voiceschanged', load)
    return () => speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])
  return voices
}

export default function StudySettings() {
  const { t, goal, setGoal, show, setShow } = useSettings()
  const voices = useVoices()
  const [speed, setSpeed] = useState(() => read('holabao.rate') ?? '1')
  const [, refresh] = useState(0)

  const voiceRow = (lang: VoiceLang, label: string, sample: string) => {
    const list = voicesFor(voices, lang)
    return (
      <div key={lang}>
        <p className="font-bold">{label}</p>
        {list.length === 0 ? (
          <p role="alert">{t('noVoice')}</p>
        ) : (
          <div className="flex gap-2">
            <select aria-label={`${t('voice')}: ${label}`} className="min-h-11 min-w-0 flex-1 rounded-2xl border-2 border-line bg-card px-2" value={pickVoice(voices, lang, read(voiceKey(lang)))?.voiceURI} onChange={(e) => {
              setVoice(lang, e.target.value)
              refresh((n) => n + 1)
            }}>
              {list.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
            </select>
            <button type="button" className={outline} onClick={() => speak(sample, lang)}>{t('testVoice')}</button>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <Card>
        <Choice legend={`${t('dailyGoal')} (${t('minutes')})`} name="goal" value={String(goal)} onChange={(v) => setGoal(Number(v))} options={GOALS.map((g) => ({ value: String(g), label: String(g) }))} />
        <p className="mt-2 text-sm text-text-muted">{t('goalWords').replace('{es}', String(newWordLimits(goal).es)).replace('{zh}', String(newWordLimits(goal).zh))}</p>
        {goal >= BOOST && <p role="note" className="mt-2 rounded-2xl bg-tint-peach p-3 text-sm text-[var(--c-text-light)] dark:bg-tint-peach/15 dark:text-text">{t('boostNote')}</p>}
      </Card>
      <Card>
        <h2 className="mb-2 text-xl font-extrabold">{t('display')}</h2>
        {SHOW.map(([key, label]) => (
          <label key={key} className="flex min-h-11 items-center justify-between gap-3">
            {t(label)}
            <input type="checkbox" className="size-6 shrink-0 accent-accent disabled:opacity-50" checked={show[key]}
              // Nghĩa còn lại duy nhất thì khóa, để không tắt hết nghĩa
              disabled={(key === 'vi' && show.vi && !show.en) || (key === 'en' && show.en && !show.vi)}
              aria-describedby={key === 'vi' || key === 'en' ? 'meaning-note' : undefined} onChange={(e) => {
              const next = { ...show, [key]: e.target.checked }
              // Phải bật ít nhất một ngôn ngữ nghĩa
              if (next.vi || next.en) setShow(next)
            }} />
          </label>
        ))}
        <p id="meaning-note" className="mt-1 text-sm text-text-muted">{t('meaningNote')}</p>
      </Card>
      <Card>
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold">{t('voice')}</h2>
          {voiceRow('es-ES', t('spanish'), 'Hola, ¿qué tal?')}
          {voiceRow('zh-CN', t('chinese'), '你好，很高兴认识你。')}
          <Choice legend={t('speed')} name="speed" value={speed} onChange={(v) => {
            setSpeed(v)
            write('holabao.rate', v)
          }} options={RATES.map((r) => ({ value: String(r), label: `${r}×` }))} />
          <p className="text-sm">{t('voiceHelp')}</p>
        </div>
      </Card>
    </>
  )
}
