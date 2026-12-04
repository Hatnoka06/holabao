import { useSettings } from '../settings'

export default function StudySwitch() {
  const { study, setStudy, t } = useSettings()
  return (
    <div role="group" aria-label={t('studyLanguage')} className="flex w-fit gap-1 rounded-button border border-line bg-card p-1">
      {([['zh', '中文', 'zh-CN'], ['es', 'Español', 'es']] as const).map(([value, label, lang]) => (
        <button
          key={value}
          type="button"
          lang={lang}
          data-study={value}
          aria-pressed={study === value}
          onClick={() => setStudy(value)}
          className={`min-h-11 rounded-button px-4 font-bold ${study === value ? 'bg-accent text-on-accent' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
