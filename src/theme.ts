export type ThemeMode = 'light' | 'dark' | 'system'

const KEY = 'holabao.theme'

export function readMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

export function saveMode(mode: ThemeMode) {
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    // Trình duyệt chặn lưu trữ: vẫn đổi giao diện, chỉ không ghi nhớ
  }
}

export function resolveTheme(mode: ThemeMode, systemDark: boolean): 'light' | 'dark' {
  if (mode !== 'system') return mode
  return systemDark ? 'dark' : 'light'
}
