import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { dictionaries, type Key, type Lang } from './i18n'
import { read, write } from './storage'
import type { ThemeMode } from './theme'
import { useTheme } from './useTheme'

type Settings = {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: ThemeMode
  setTheme: (mode: ThemeMode) => void
  toneColors: boolean
  setToneColors: (on: boolean) => void
  t: (key: Key) => string
}

const Context = createContext<Settings | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useTheme()
  const [lang, setLang] = useState<Lang>(() => (read('holabao.lang') === 'en' ? 'en' : 'vi'))
  const [toneColors, setToneColors] = useState(() => read('holabao.toneColors') !== 'off')

  useEffect(() => {
    document.documentElement.lang = lang
    write('holabao.lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('no-tone-colors', !toneColors)
    write('holabao.toneColors', toneColors ? 'on' : 'off')
  }, [toneColors])

  const t = (key: Key) => dictionaries[lang][key]

  return (
    <Context value={{ lang, setLang, theme, setTheme, toneColors, setToneColors, t }}>
      {children}
    </Context>
  )
}

export function useSettings() {
  const value = useContext(Context)
  if (!value) throw new Error('useSettings cần SettingsProvider')
  return value
}
