import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { dictionaries, type Key, type Lang } from './i18n'
import { scheduleSync } from './lib/cloud'
import { PREFS_EVENT } from './lib/prefs'
import { read, write } from './storage'
import { readMode } from './theme'
import type { ThemeMode } from './theme'
import { useTheme } from './useTheme'

type Settings = {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: ThemeMode
  setTheme: (mode: ThemeMode) => void
  toneColors: boolean
  setToneColors: (on: boolean) => void
  study: Study
  setStudy: (study: Study) => void
  goal: number
  setGoal: (goal: number) => void
  show: Show
  setShow: (show: Show) => void
  pinyinHelp: PinyinHelp
  setPinyinHelp: (mode: PinyinHelp) => void
  t: (key: Key) => string
}

/** Thứ tiếng đang học: quyết định màu nhấn và linh vật */
export type Study = 'es' | 'zh'

/** Pinyin trong bài luyện: tự động (HSK 1–2 luôn hiện, cấp sau chạm để hiện), luôn hiện, chạm để hiện, ẩn */
export type PinyinHelp = 'auto' | 'always' | 'tap' | 'off'
const readPinyinHelp = (): PinyinHelp => {
  const v = read('holabao.pinyinHelp')
  return v === 'always' || v === 'tap' || v === 'off' ? v : 'auto'
}

/** "Ngôn ngữ hiển thị" (SPEC 4.4) */
export type Show = { vi: boolean; en: boolean; pinyin: boolean; hanViet: boolean; twin: boolean; bridge: boolean; esPron: boolean }
const DEFAULT_SHOW: Show = { vi: true, en: false, pinyin: true, hanViet: true, twin: false, bridge: true, esPron: true }

function readShow(): Show {
  try {
    return { ...DEFAULT_SHOW, ...JSON.parse(read('holabao.show') ?? '{}') }
  } catch {
    return DEFAULT_SHOW
  }
}

const Context = createContext<Settings | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useTheme()
  const [lang, setLang] = useState<Lang>(() => (read('holabao.lang') === 'en' ? 'en' : 'vi'))
  const [toneColors, setToneColors] = useState(() => read('holabao.toneColors') !== 'off')

  const [goal, setGoal] = useState(() => Number(read('holabao.goal')) || 10)
  const [show, setShow] = useState(readShow)
  const [pinyinHelp, setPinyinHelp] = useState(readPinyinHelp)
  useEffect(() => write('holabao.pinyinHelp', pinyinHelp), [pinyinHelp])
  const [study, setStudy] = useState<Study>(() => (read('holabao.study') === 'es' ? 'es' : 'zh'))
  useEffect(() => write('holabao.study', study), [study])

  useEffect(() => write('holabao.goal', String(goal)), [goal])
  useEffect(() => write('holabao.show', JSON.stringify(show)), [show])

  useEffect(() => {
    document.documentElement.lang = lang
    write('holabao.lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('no-tone-colors', !toneColors)
    write('holabao.toneColors', toneColors ? 'on' : 'off')
  }, [toneColors])

  // Đăng nhập trên máy mới: nhận cài đặt của tài khoản
  useEffect(() => {
    const reload = () => {
      setLang(read('holabao.lang') === 'en' ? 'en' : 'vi')
      setTheme(readMode())
      setToneColors(read('holabao.toneColors') !== 'off')
      setGoal(Number(read('holabao.goal')) || 10)
      setShow(readShow())
      setStudy(read('holabao.study') === 'es' ? 'es' : 'zh')
      setPinyinHelp(readPinyinHelp())
    }
    window.addEventListener(PREFS_EVENT, reload)
    return () => window.removeEventListener(PREFS_EVENT, reload)
  }, [setTheme])

  // Đổi cài đặt thì vài giây sau tự lưu lên tài khoản
  const prefs = JSON.stringify([lang, theme, toneColors, goal, show, study, pinyinHelp])
  useEffect(() => scheduleSync(), [prefs])

  const t = (key: Key) => dictionaries[lang][key]

  return (
    <Context value={{ lang, setLang, theme, setTheme, toneColors, setToneColors, study, setStudy, goal, setGoal, show, setShow, pinyinHelp, setPinyinHelp, t }}>
      {children}
    </Context>
  )
}

export function useSettings() {
  const value = useContext(Context)
  if (!value) throw new Error('useSettings cần SettingsProvider')
  return value
}
