import { BOOST, GOALS, newWordLimits } from '../lib/progress'
import { useSettings, type Show } from '../settings'
import Choice from './Choice'
import { Card } from './Page'
import VoicePanel from './VoicePanel'

const SHOW: [keyof Show, 'vietnamese' | 'english' | 'showPinyin' | 'hanViet' | 'twin' | 'bridge' | 'esPron'][] = [
  ['vi', 'vietnamese'], ['en', 'english'], ['pinyin', 'showPinyin'], ['hanViet', 'hanViet'], ['twin', 'twin'], ['bridge', 'bridge'], ['esPron', 'esPron'],
]

export default function StudySettings() {
  const { t, goal, setGoal, show, setShow } = useSettings()

  return (
    <>
      <Card>
        <Choice legend={`${t('dailyGoal')} (${t('minutes')})`} name="goal" value={String(goal)} onChange={(v) => setGoal(Number(v))} options={GOALS.map((g) => ({ value: String(g), label: String(g) }))} />
        <p className="mt-2 text-base text-text-muted">{t('goalWords').replace('{es}', String(newWordLimits(goal).es)).replace('{zh}', String(newWordLimits(goal).zh))}</p>
        {goal >= BOOST && <p role="note" className="mt-2 rounded-2xl bg-tint-peach p-3 text-base text-[var(--c-text-light)] dark:bg-tint-peach/15 dark:text-text">{t('boostNote')}</p>}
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
