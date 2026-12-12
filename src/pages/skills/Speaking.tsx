import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Icon, Scene } from '../../components/Art'
import { outline, primary } from '../../components/button'
import { Card } from '../../components/Page'
import Pinyin from '../../components/Pinyin'
import { usePick } from '../../components/Sentence'
import { voiceLang } from '../../components/Speak'
import { htmlLang } from '../../components/WordCard'
import type { Unit } from '../../content/schema'
import { finishSkill, recordPractice } from '../../lib/db'
import { compareSpeech, speakingLines } from '../../lib/speech'
import { speak } from '../../lib/tts'
import { canRecognize, useRecorder } from '../../lib/useRecorder'
import { useSettings } from '../../settings'

/** Luyện nói kiểu nhại theo (SPEC 10.8 bước 4): nghe mẫu, ghi âm, nghe lại so sánh */
export default function Speaking({ unit }: { unit: Unit }) {
  const { t } = useSettings()
  const [lines] = useState(() => speakingLines(unit.lang, [...unit.readings.flatMap((r) => r.lines), ...unit.grammar.flatMap((g) => g.examples)]))
  const [index, setIndex] = useState(0)
  if (!lines.length) return <Card><p>{t('noSpeaking')}</p></Card>
  if (index >= lines.length) return <Done unit={unit} onRedo={() => setIndex(0)} />
  return (
    <>
      <p className="text-base text-text-muted">{t('speakingHelp')}</p>
      <div className="flex items-center gap-3">
        <div role="progressbar" aria-valuenow={index} aria-valuemin={0} aria-valuemax={lines.length} className="h-3 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(100 * index) / lines.length}%` }} />
        </div>
        <span className="num text-sm font-bold text-text-muted">{index + 1}/{lines.length}</span>
      </div>
      <Line key={index} unit={unit} line={lines[index]} />
      <div className="flex justify-between gap-2">
        <button type="button" className={outline} disabled={index === 0} onClick={() => setIndex(index - 1)}>{t('prevSentence')}</button>
        <button type="button" className={primary} onClick={() => setIndex(index + 1)}>{t('nextSentence')}</button>
      </div>
    </>
  )
}

type LineData = { text: string; pinyin?: string; vi: string; en: string; speaker?: string }

function Line({ unit, line }: { unit: Unit; line: LineData }) {
  const { t, show, goal } = useSettings()
  const pick = usePick()
  const voice = voiceLang(unit.lang)
  const rec = useRecorder(voice)
  const [missingVoice, setMissingVoice] = useState(false)
  const check = rec.heard
    ? rec.heard.map((h) => compareSpeech(unit.lang, line.text, h)).sort((a, b) => b.score - a.score)[0]
    : undefined

  useEffect(() => {
    if (check) void recordPractice('speaking', unit.id, check.score >= 70, goal)
  }, [rec.heard])

  const say = (rate?: number) => setMissingVoice(!speak(line.text, voice, rate))
  const recording = rec.state === 'recording'
  return (
    <Card className="flex flex-col items-center gap-4 text-center">
      <div>
        <p lang={htmlLang(unit.lang)} className="text-3xl font-bold leading-snug">
          {check ? check.parts.map((p, i) => (
            <span key={i} className={p.ok ? '' : 'text-wrong underline decoration-2 underline-offset-4'}>{p.text}{unit.lang === 'es' ? ' ' : ''}</span>
          )) : line.text}
        </p>
        {line.pinyin && show.pinyin && <p className="mt-1"><Pinyin text={line.pinyin} /></p>}
        <p className="mt-1 text-text-muted">{pick(line)}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" data-speak className={outline} onClick={() => say()}>
          <Icon name="listening" size={28} /> {t('listenModel')}
        </button>
        <button type="button" data-speak className={outline} onClick={() => say(0.6)}>{t('listenSlow')}</button>
      </div>
      {missingVoice && <p role="alert" className="text-base">{t('noVoice')}</p>}

      <button type="button" aria-pressed={recording} onClick={recording ? rec.stop : () => void rec.start()}
        className={`flex size-24 flex-col items-center justify-center rounded-full border-4 text-sm font-extrabold ${recording ? 'animate-pulse border-wrong bg-wrong text-white' : 'border-accent bg-accent text-on-accent'}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {recording ? <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" /> : <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>}
        </svg>
        {recording ? t('recordStop') : t('recordStart')}
      </button>
      {recording && <p role="status" className="font-bold">{t('recording')}</p>}
      {rec.state === 'denied' && <p role="alert" className="max-w-sm">{t('micDenied')}</p>}
      {rec.state === 'missing' && <p role="alert" className="max-w-sm">{t('micMissing')}</p>}

      {rec.audio && (
        <button type="button" className={outline} onClick={rec.play}>{t('playMine')}</button>
      )}
      {rec.audio && !recording && (check ? (
        <div role="status" className="flex flex-col items-center gap-1">
          <p><span className="text-text-muted">{t('speechScore')}: </span><b className="num text-2xl">{check.score}%</b></p>
          <p className="max-w-sm">{t(check.score >= 85 ? 'speechGood' : check.score >= 50 ? 'speechOkay' : 'speechRetry')}</p>
        </div>
      ) : !canRecognize() && <p className="max-w-sm text-base text-text-muted">{t('speechNoCheck')}</p>)}
    </Card>
  )
}

function Done({ unit, onRedo }: { unit: Unit; onRedo: () => void }) {
  const { t } = useSettings()
  useEffect(() => void finishSkill(unit.id, 'speaking'), [])
  return (
    <Card className="flex flex-col items-center gap-3 text-center">
      <Scene name="celebrate-together" size={220} />
      <p className="text-xl font-extrabold">{t('speakingDone')}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" className={outline} onClick={onRedo}>{t('redo')}</button>
        <Link to={`/unit/${unit.id}/test`} className={primary}>{t('unitTest')}</Link>
      </div>
    </Card>
  )
}
