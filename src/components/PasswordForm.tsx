import { useState, type FormEvent } from 'react'
import { signInWithPassword, signUpWithPassword, validName } from '../lib/cloud'
import type { Key } from '../i18n'
import { useSettings } from '../settings'
import { primary } from './button'

const input = 'min-h-12 w-full min-w-0 rounded-2xl border-2 border-line bg-card px-3 font-bold'

/** Lỗi của Supabase đổi thành câu dễ hiểu */
export function errorKey(message: string): Key | null {
  if (/invalid login credentials/i.test(message)) return 'wrongPassword'
  if (/already registered|already exists/i.test(message)) return 'nameTaken'
  if (/email not confirmed/i.test(message)) return 'confirmEmailOn'
  if (/password/i.test(message) && /least|short|weak/i.test(message)) return 'passwordShort'
  if (/failed to fetch|network/i.test(message)) return 'updateOffline'
  return null
}

/** Đăng nhập hoặc tạo tài khoản bằng tên đăng nhập và mật khẩu */
export default function PasswordForm() {
  const { t } = useSettings()
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [again, setAgain] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const fail = (key: Key) => setError(t(key))
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (!validName(name)) return fail('nameRule')
    if (password.length < 6) return fail('passwordShort')
    if (mode === 'up' && password !== again) return fail('passwordMismatch')
    setBusy(true)
    try {
      if (mode === 'in') await signInWithPassword(name, password)
      else if (!(await signUpWithPassword(name, password))) fail('confirmEmailOn')
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e)
      const key = navigator.onLine ? errorKey(message) : 'updateOffline'
      setError(key ? t(key) : message)
    } finally {
      setBusy(false)
    }
  }

  const tab = (value: 'in' | 'up', label: Key) => (
    <button type="button" role="tab" aria-selected={mode === value} onClick={() => { setMode(value); setError('') }}
      className={`relative z-10 min-h-11 flex-1 rounded-xl font-display font-semibold ${mode === value ? 'text-on-accent' : 'text-text-muted'}`}>
      {t(label)}
    </button>
  )

  return (
    <form className="flex flex-col gap-3" onSubmit={(e) => void submit(e)}>
      <div role="tablist" className="relative flex rounded-2xl border border-line p-1">
        {/* Nền màu trượt sang tab đang chọn */}
        <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-xl bg-accent transition-transform duration-500 ease-[var(--ease-spring)]"
          style={{ transform: mode === 'up' ? 'translateX(100%)' : 'none' }} />
        {tab('in', 'signIn')}
        {tab('up', 'createAccount')}
      </div>
      <label className="flex flex-col gap-1 font-bold">
        {t('username')}
        <input required autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="username" className={input}
          value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      {mode === 'up' && <p className="-mt-2 text-base text-text-muted">{t('nameRule')}</p>}
      <label className="flex flex-col gap-1 font-bold">
        {t('password')}
        <input required type={show ? 'text' : 'password'} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} className={input}
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {mode === 'up' && (
        <label className="rise flex flex-col gap-1 font-bold">
          {t('passwordAgain')}
          <input required type={show ? 'text' : 'password'} autoComplete="new-password" className={input}
            value={again} onChange={(e) => setAgain(e.target.value)} />
        </label>
      )}
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" className="size-5" checked={show} onChange={(e) => setShow(e.target.checked)} />
        {t('showPassword')}
      </label>
      <button type="submit" className={primary} disabled={busy}>{t(mode === 'in' ? 'signIn' : 'createAccount')}</button>
      {error && <p role="alert" className="text-wrong">{error}</p>}
    </form>
  )
}
