import { BOOST, GOALS, newWordLimits } from '../lib/progress'
import { useSettings, type Show } from '../settings'
import Choice from './Choice'
import { Card } from './Page'
import VoicePanel from './VoicePanel'

const SHOW: [keyof Show, 'showPinyin' | 'hanViet' | 'twin' | 'bridge' | 'esPron'][] = [
  ['pinyin', 'showPinyin'], ['hanViet', 'hanViet'], ['twin', 'twin'], ['bridge', 'bridge'], ['esPron', 'esPron'],
]

export default function StudySettings() {
  const { t, goal, setGoal, show, setShow, lang } = useSettings()
  // Nghĩa luôn theo ngôn ngữ app; công tắc này chỉ bật/tắt nghĩa của ngôn ngữ còn lại
  const other = lang === 'en' ? 'vi' : 'en'
  const bothOn = show.vi && show.en

  return (
    <>
      <Card>
        <Choice legend={`${t('dailyGoal')} (${t('minutes')})`} name="goal" value={String(goal)} onChange={(v) => setGoal(Number(v))} options={GOALS.map((g) => ({ value: String(g), label: String(g) }))} />
        <p className="mt-2 text-base text-text-muted">{t('goalWords').replace('{es}', String(newWordLimits(goal).es)).replace('{zh}', String(newWordLimits(goal).zh))}</p>
        {goal >= BOOST && <p role="note" className="mt-2 rounded-2xl bg-tint-peach p-3 text-base text-[var(--c-text-light)] dark:bg-tint-peach/15 dark:text-text">{t('boostNote')}</p>}
      </Card>
      <Card>
        <h2 className="mb-2 text-xl font-extrabold">{t('display')}</h2>
        <label className="flex min-h-11 items-center justify-between gap-3">
          {t(other === 'vi' ? 'alsoVi' : 'alsoEn')}
          <input type="checkbox" className="size-6 shrink-0 accent-accent" checked={bothOn} aria-describedby="meaning-note" onChange={(e) => setShow({ ...show, vi: true, en: e.target.checked })} />
        </label>
        {/* Phiên âm kiểu Việt chỉ hiện khi giao diện tiếng Việt, nên công tắc cũng chỉ hiện khi đó */}
        {SHOW.filter(([key]) => key !== 'esPron' || lang === 'vi').map(([key, label]) => (
          <label key={key} className="flex min-h-11 items-center justify-between gap-3">
            {t(label)}
            <input type="checkbox" className="size-6 shrink-0 accent-accent" checked={show[key]} onChange={(e) => setShow({ ...show, [key]: e.target.checked })} />
          </label>
        ))}
        <p id="meaning-note" className="mt-1 text-base text-text-muted">{t('meaningNote')}</p>
      </Card>
      <Card>
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold">{t('voiceAndPinyin')}</h2>
          <VoicePanel />
          <p className="text-base">{t('voiceHelp')}</p>
        </div>
      </Card>
    </>
  )
}
