import { useEffect, useState } from 'react'
import { readMode, resolveTheme, saveMode, type ThemeMode } from './theme'

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(readMode)

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () =>
      document.documentElement.classList.toggle('dark', resolveTheme(mode, media.matches) === 'dark')
    apply()
    saveMode(mode)
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode])

  return [mode, setMode] as const
}
