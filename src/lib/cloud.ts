/** Tài khoản Supabase. Không có khóa trong .env.local thì app chạy như cũ, chỉ lưu trên máy. */
import type { SupabaseClient } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { read, write } from '../storage'
import { db } from './db'
import { applyPrefs, lastPrefs, localPrefs, mergePrefs, rememberPrefs, type Prefs } from './prefs'
import { syncAll, type Remote, type Row } from './sync'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const cloudReady = !!(url && key) && import.meta.env.MODE !== 'test'

export type CloudState = {
  email: string | null
  status: 'idle' | 'syncing' | 'done' | 'error' | 'otherUser'
  syncedAt: number
  /** Đã biết máy này đăng nhập hay chưa (để không nháy màn đăng nhập) */
  ready: boolean
  /** Người dùng chọn học không cần tài khoản */
  guest: boolean
  /** Lỗi đồng bộ gần nhất (bảng nào, máy chủ nói gì) để người dùng gửi lại khi cần */
  detail?: string
}
let state: CloudState = { email: null, status: 'idle', syncedAt: Number(read('holabao.syncedAt')) || 0, ready: false, guest: read('holabao.guest') === '1' }
const listeners = new Set<() => void>()
function set(change: Partial<CloudState>) {
  state = { ...state, ...change }
  listeners.forEach((l) => l())
}
export const useCloud = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => state)

let client: Promise<SupabaseClient> | undefined
// Tải thư viện khi cần để app mở nhanh
const supabase = () => (client ??= import('@supabase/supabase-js').then((m) => m.createClient(url!, key!)))

const PAGE = 1000
function remoteOf(sb: SupabaseClient): Remote {
  return {
    async all(table) {
      const rows: Row[] = []
      for (let from = 0; ; from += PAGE) {
        const order = table === 'daily_log' ? 'date' : table === 'attempts' ? 'client_key' : table === 'review_states' ? 'id' : 'word_id'
        const { data, error } = await sb.from(table).select('*').order(order).range(from, from + PAGE - 1)
        if (error) throw error
        rows.push(...data)
        if (data.length < PAGE) return rows
      }
    },
    async upsert(table, rows, onConflict) {
      for (let i = 0; i < rows.length; i += PAGE) {
        const { error } = await sb.from(table).upsert(rows.slice(i, i + PAGE), { onConflict })
        if (error) throw error
      }
    },
  }
}

let running = false
let timer: ReturnType<typeof setTimeout> | undefined

/** Gom các thay đổi liên tiếp, đồng bộ một lần sau vài giây */
export function scheduleSync(delay = 4000) {
  if (!cloudReady || running) return
  clearTimeout(timer)
  timer = setTimeout(() => void syncNow(), delay)
}
export async function syncNow() {
  if (!cloudReady || running) return
  running = true
  try {
    const sb = await supabase()
    const { data } = await sb.auth.getSession()
    const user = data.session?.user
    if (!user) return
    // Không trộn tiến độ của hai tài khoản trên cùng một máy
    const owner = read('holabao.uid') || null
    if (owner && owner !== user.id) return set({ status: 'otherUser' })
    write('holabao.uid', user.id)
    set({ status: 'syncing' })
    await syncAll(remoteOf(sb), user.id)
    // Cài đặt (ngôn ngữ, màu, mục tiêu…) đi theo tài khoản; lấy hồ sơ mới nhất từ máy chủ
    const fresh = (await sb.auth.getUser()).data.user ?? user
    const local = localPrefs()
    const { push, apply } = mergePrefs(local, lastPrefs(), fresh.user_metadata?.prefs as Prefs | undefined)
    if (push) await sb.auth.updateUser({ data: { prefs: push } })
    if (apply) applyPrefs(apply)
    rememberPrefs(apply ?? local)
    const syncedAt = Date.now()
    write('holabao.syncedAt', String(syncedAt))
    set({ status: 'done', syncedAt, detail: undefined })
  } catch (error) {
    const detail = error instanceof Error ? error.message : JSON.stringify(error)
    console.warn('Đồng bộ lỗi:', detail)
    set({ status: 'error', detail })
  } finally {
    running = false
  }
}

export async function startCloud() {
  if (!cloudReady) return
  const sb = await supabase()
  // Mạng chậm cũng không bắt chờ mãi
  setTimeout(() => set({ ready: true }), 3000)
  sb.auth.onAuthStateChange((event, session) => {
    set({ email: session?.user.email ?? null, ready: true })
    // Không gọi Supabase ngay trong callback này (sẽ kẹt khóa auth)
    if (session && (event === 'INITIAL_SESSION' || event === 'SIGNED_IN')) setTimeout(() => void syncNow(), 0)
  })
  window.addEventListener('online', () => void syncNow())
  document.addEventListener('visibilitychange', () => void syncNow())
  // Học xong câu nào thì vài giây sau tự đẩy lên; bỏ qua thay đổi do chính lần đồng bộ ghi vào
  for (const table of db.tables) {
    table.hook('creating', () => void scheduleSync())
    table.hook('updating', () => void scheduleSync())
    table.hook('deleting', () => void scheduleSync())
  }
  // Mở app lâu trên máy khác vẫn thấy tiến độ mới
  setInterval(() => document.visibilityState === 'visible' && void syncNow(), 3 * 60_000)
}

/** Máy đang giữ tiến độ của tài khoản khác (thường là tài khoản cũ của chính người dùng): người dùng đồng ý thì gộp vào tài khoản đang đăng nhập */
export async function adoptDevice() {
  write('holabao.uid', '')
  await syncNow()
}

/** Gửi email chứa link đăng nhập (và mã số, nếu mẫu email có {{ .Token }}) */
export async function sendLogin(email: string) {
  const { error } = await (await supabase()).auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin } })
  if (error) throw error
}

export async function confirmCode(email: string, token: string) {
  const { error } = await (await supabase()).auth.verifyOtp({ email, token, type: 'email' })
  if (error) throw error
}

export async function signOut() {
  await (await supabase()).auth.signOut()
  write('holabao.guest', '0')
  set({ email: null, status: 'idle', guest: false })
}

/** Tên đăng nhập đổi thành địa chỉ email nội bộ (Supabase cần email); gõ email thật thì dùng luôn */
export function accountEmail(name: string) {
  const clean = name.trim().toLowerCase()
  return clean.includes('@') ? clean : `${clean}@users.holabao.app`
}
export const validName = (name: string) => /^[a-z0-9._-]{3,30}$/.test(name.trim().toLowerCase()) || name.includes('@')

export async function signInWithPassword(name: string, password: string) {
  const { error } = await (await supabase()).auth.signInWithPassword({ email: accountEmail(name), password })
  if (error) throw error
}

/** Tạo tài khoản. Trả về false nếu Supabase còn bật "xác nhận email" (chưa đăng nhập được ngay) */
export async function signUpWithPassword(name: string, password: string) {
  const { data, error } = await (await supabase()).auth.signUp({ email: accountEmail(name), password })
  if (error) throw error
  return !!data.session
}

/** Tài khoản cũ (đăng nhập bằng mã email) đặt mật khẩu để lần sau gõ email + mật khẩu */
export async function setPassword(password: string) {
  const { error } = await (await supabase()).auth.updateUser({ password })
  if (error) throw error
}

/** Học không cần tài khoản: chỉ lưu trên máy này */
export function continueAsGuest() {
  write('holabao.guest', '1')
  set({ guest: true })
}
