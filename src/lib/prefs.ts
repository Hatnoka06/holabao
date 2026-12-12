/** Cài đặt đi theo tài khoản: lưu trong hồ sơ người dùng của Supabase, không cần thêm bảng */
import { read, write } from '../storage'

export const PREF_KEYS = ['holabao.lang', 'holabao.theme', 'holabao.toneColors', 'holabao.goal', 'holabao.show', 'holabao.study', 'holabao.pinyinHelp', 'holabao.rate', 'holabao.pitch', 'holabao.sound', 'holabao.wardrobe', 'holabao.nickname', 'holabao.bond', 'holabao.voice.es-ES', 'holabao.voice.zh-CN', 'holabao.weekGoal', 'holabao.reminder'] as const
// Không đồng bộ holabao.reminderShown: ngày đã hiện lời nhắc là trạng thái riêng của từng máy
const LAST = 'holabao.prefsSynced'
export const PREFS_EVENT = 'holabao:prefs'

export type Prefs = Partial<Record<(typeof PREF_KEYS)[number], string>>

export function localPrefs(): Prefs {
  const prefs: Prefs = {}
  for (const key of PREF_KEYS) {
    const value = read(key)
    if (value !== null) prefs[key] = value
  }
  return prefs
}

const same = (a: Prefs | undefined, b: Prefs | undefined) => JSON.stringify(a ?? {}) === JSON.stringify(b ?? {})

/**
 * Quyết định sau mỗi lần đồng bộ:
 * - đổi trên máy này từ lần trước: đẩy lên;
 * - máy mới (chưa đồng bộ lần nào) hoặc chưa đổi gì: lấy bản trên tài khoản.
 */
export function mergePrefs(local: Prefs, last: Prefs | null, remote: Prefs | undefined): { push?: Prefs; apply?: Prefs } {
  const changedHere = last !== null && !same(local, last)
  if (changedHere || !remote) return same(local, remote) ? {} : { push: local }
  return same(local, remote) ? {} : { apply: remote }
}

export function lastPrefs(): Prefs | null {
  try {
    const saved = read(LAST)
    return saved ? (JSON.parse(saved) as Prefs) : null
  } catch {
    return null
  }
}

export function rememberPrefs(prefs: Prefs) {
  write(LAST, JSON.stringify(prefs))
}

/** Ghi cài đặt của tài khoản vào máy rồi báo cho app đọc lại */
export function applyPrefs(prefs: Prefs) {
  for (const key of PREF_KEYS) if (prefs[key] !== undefined) write(key, prefs[key]!)
  window.dispatchEvent(new Event(PREFS_EVENT))
}
