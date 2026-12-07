import { useState, type FormEvent } from 'react'
import { confirmCode, sendLogin } from '../lib/cloud'
import { useSettings } from '../settings'
import { outline, primary } from './button'

const input = 'min-h-12 w-full min-w-0 rounded-2xl border-2 border-line bg-card px-3 font-bold'

/** Đăng nhập bằng email: gửi thư, rồi gõ mã trong thư (hoặc bấm link trong thư) */
export default function SignInForm() {
  const { t } = useSettings()
  const [address, setAddress] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = (action: () => Promise<void>) => async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(navigator.onLine ? (e instanceof Error ? e.message : String(e)) : t('updateOffline'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <form className="flex flex-col gap-3" onSubmit={submit(async () => { await sendLogin(address.trim()); setSent(true) })}>
        <input type="email" required autoComplete="email" aria-label="Email" placeholder="Email" className={input} value={address} onChange={(e) => setAddress(e.target.value)} />
        <button type="submit" className={sent ? outline : primary} disabled={busy}>{t(sent ? 'sendAgain' : 'sendLink')}</button>
      </form>
      {sent && (
        <form className="flex flex-col gap-3" onSubmit={submit(() => confirmCode(address.trim(), code.trim()))}>
          <p role="status">{t('checkEmail')}</p>
          <input inputMode="numeric" autoComplete="one-time-code" aria-label={t('emailCode')} placeholder={t('emailCode')} className={input} value={code} onChange={(e) => setCode(e.target.value)} />
          <button type="submit" className={primary} disabled={busy || !code.trim()}>{t('signIn')}</button>
        </form>
      )}
      {error && <p role="alert" className="text-wrong">{error}</p>}
    </div>
  )
}
