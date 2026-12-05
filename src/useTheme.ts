import { useEffect, useState } from 'react'
import tokens from '../brand/tokens.json'
import { readMode, resolveTheme, saveMode, type ThemeMode } from './theme'

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(readMode)

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = resolveTheme(mode, media.matches) === 'dark'
      document.documentElement.classList.toggle('dark', dark)
      // Thanh trạng thái của máy cùng màu nền app
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? tokens.color.bg.dark : tokens.color.bg.light)
      document.querySelector('link[rel="icon"]')?.setAttribute('href', `/brand/logo/${dark ? 'app-icon-dark' : 'favicon'}.svg`)
    }
    apply()
    saveMode(mode)
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode])

  return [mode, setMode] as const
}
