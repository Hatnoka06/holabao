import { useEffect, useState } from 'react'
import { SOUND_KEY, playAnswer, soundOn } from '../lib/sfx'
import { PITCHES, RATES, pickVoice, regionOf, setVoice, speak, voiceKey, voicesFor, type VoiceLang } from '../lib/tts'
import { useSettings, type PinyinHelp } from '../settings'
import { read, write } from '../storage'
import { outline } from './button'
import Choice from './Choice'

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

const SAMPLE: Record<VoiceLang, string> = { 'es-ES': 'Hola, ¿qué tal? Me llamo Churro.', 'zh-CN': '你好，我叫包包。很高兴认识你。' }

/** Chọn giọng, tốc độ, độ cao giọng; với tiếng Trung thêm cách hiện pinyin khi luyện. `only` để chỉ hiện một thứ tiếng (trong bài học) */
export default function VoicePanel({ only }: { only?: 'es' | 'zh' }) {
  const { t, lang: ui, pinyinHelp, setPinyinHelp } = useSettings()
  const voices = useVoices()
  const [speed, setSpeed] = useState(() => read('holabao.rate') ?? '1')
  const [pitch, setPitch] = useState(() => read('holabao.pitch') ?? '1')
  const [sound, setSound] = useState(() => (soundOn() ? 'on' : 'off'))
  const [, refresh] = useState(0)
  const langs: [VoiceLang, string][] = [['es-ES', t('spanish')], ['zh-CN', t('chinese')]]

  const row = (lang: VoiceLang, label: string) => {
    const list = voicesFor(voices, lang)
    return (
      <div key={lang} className="flex flex-col gap-1">
        <p className="font-bold">{label}</p>
        {list.length === 0 ? (
          <p role="alert">{t('noVoice')}</p>
        ) : (
          <div className="flex gap-2">
            <select aria-label={`${t('voice')}: ${label}`} className="min-h-11 min-w-0 flex-1 rounded-2xl border-2 border-line bg-card px-2" value={pickVoice(voices, lang, read(voiceKey(lang)))?.voiceURI} onChange={(e) => {
              setVoice(lang, e.target.value)
              refresh((n) => n + 1)
              speak(SAMPLE[lang], lang)
            }}>
              {list.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} · {regionOf(v, ui)}</option>)}
            </select>
            <button type="button" className={outline} onClick={() => speak(SAMPLE[lang], lang)}>{t('testVoice')}</button>
          </div>
        )}
        {list.length > 0 && <p className="text-xs text-text-muted">{t('voiceCount').replace('{n}', String(list.length))}</p>}
      </div>
    )
  }

  const sampleLang: VoiceLang = only === 'es' ? 'es-ES' : 'zh-CN'
  return (
    <div className="flex flex-col gap-4">
      {langs.filter(([l]) => !only || l.startsWith(only)).map(([l, label]) => row(l, label))}
      <Choice legend={t('speed')} name="speed" value={speed} onChange={(v) => {
        setSpeed(v)
        write('holabao.rate', v)
        speak(SAMPLE[sampleLang], sampleLang)
      }} options={RATES.map((r) => ({ value: String(r), label: `${r}×` }))} />
      <Choice legend={t('pitch')} name="pitch" value={pitch} onChange={(v) => {
        setPitch(v)
        write('holabao.pitch', v)
        speak(SAMPLE[sampleLang], sampleLang)
      }} options={PITCHES.map((p) => ({ value: String(p), label: t(p > 1 ? 'pitchHigh' : p < 1 ? 'pitchLow' : 'pitchNormal') }))} />
      <Choice legend={t('answerSound')} name="answerSound" value={sound} onChange={(v) => {
        setSound(v)
        write(SOUND_KEY, v)
        if (v === 'on') playAnswer(true, true)
      }} options={[{ value: 'on', label: t('soundOn') }, { value: 'off', label: t('soundOff') }]} />
      {only !== 'es' && (
        <div className="flex flex-col gap-1">
          <Choice wide legend={t('pinyinHelp')} name="pinyinHelp" value={pinyinHelp} onChange={(v) => setPinyinHelp(v as PinyinHelp)}
            options={(['auto', 'always', 'tap', 'off'] as const).map((m) => ({ value: m, label: t(`pinyin_${m}`) }))} />
          <p className="text-base text-text-muted">{t(`pinyin_${pinyinHelp}Help`)}</p>
        </div>
      )}
    </div>
  )
}
