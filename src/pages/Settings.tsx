import { Mascot } from '../components/Art'
import Account from '../components/Account'
import AppVersion from '../components/AppVersion'
import Choice from '../components/Choice'
import Habits from '../components/Habits'
import InstallGuide from '../components/InstallGuide'
import { Card, Page } from '../components/Page'
import StudySettings from '../components/StudySettings'
import { useSettings } from '../settings'

const TONES = [
  ['mā', 'text-tone-1'],
  ['má', 'text-tone-2'],
  ['mǎ', 'text-tone-3'],
  ['mà', 'text-tone-4'],
  ['ma', 'text-tone-5'],
]

export default function Settings() {
  const { t, lang, setLang, theme, setTheme, toneColors, setToneColors, study } = useSettings()
  return (
    <Page title={t('settings')} aside={<Mascot lang={study} mood="wink" size={56} />}>
      <Card>
        <div className="flex flex-col gap-5">
          <Choice
            legend={t('appearance')}
            name="theme"
            value={theme}
            onChange={setTheme}
            options={[
              { value: 'light', label: t('light') },
              { value: 'dark', label: t('dark') },
              { value: 'system', label: t('system') },
            ]}
          />
          <Choice
            legend={t('uiLanguage')}
            name="lang"
            value={lang}
            onChange={setLang}
            options={[
              { value: 'vi', label: 'Tiếng Việt' },
              { value: 'en', label: 'English' },
            ]}
          />
          <div>
            <label className="flex min-h-11 items-center justify-between gap-3 font-bold">
              {t('toneColors')}
              <input type="checkbox" className="size-6 accent-accent" checked={toneColors} onChange={(e) => setToneColors(e.target.checked)} />
            </label>
            <p className="flex gap-4 text-2xl" lang="zh-Latn">
              {TONES.map(([syllable, color]) => (
                <span key={syllable} className={`tone ${color}`}>
                  {syllable}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Card>
      <Habits />
      <Account />
      <StudySettings />
      <InstallGuide />
      <AppVersion />
    </Page>
  )
}
