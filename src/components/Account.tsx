import { useState, type FormEvent } from 'react'
import { cloudReady, confirmCode, sendLogin, signOut, syncNow, useCloud } from '../lib/cloud'
import { useSettings } from '../settings'
import { outline, primary } from './button'
import { Card } from './Page'

const input = 'min-h-12 w-full min-w-0 rounded-2xl border-2 border-line bg-card px-3 font-bold'

export default function Account() {
  const { t, lang } = useSettings()
  const { email, status, syncedAt } = useCloud()
  const [address, setAddress] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (!cloudReady) return null

  const submit = (action: () => Promise<void>) => async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card>
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-extrabold">{t('account')}</h2>
        {email ? (
          <>
            <p className="font-bold break-all">{email}</p>
            <p role="status">
              {status === 'syncing' ? t('syncing') : status === 'error' ? t('syncError') : status === 'otherUser' ? t('syncOtherUser') : syncedAt ? `${t('syncedAt')} ${new Date(syncedAt).toLocaleString(lang)}` : ''}
            </p>
            <button type="button" className={primary} disabled={status === 'syncing'} onClick={() => void syncNow()}>{t('syncNow')}</button>
            <button type="button" className={outline} onClick={() => void signOut()}>{t('signOut')}</button>
          </>
        ) : (
          <>
            <p>{t('signInHelp')}</p>
            <form className="flex flex-col gap-3" onSubmit={submit(async () => { await sendLogin(address.trim()); setSent(true) })}>
              <input type="email" required autoComplete="email" aria-label="Email" placeholder="Email" className={input} value={address} onChange={(e) => setAddress(e.target.value)} />
              <button type="submit" className={primary} disabled={busy}>{t('sendLink')}</button>
            </form>
            {sent && (
              <form className="flex flex-col gap-3" onSubmit={submit(() => confirmCode(address.trim(), code.trim()))}>
                <p role="status">{t('checkEmail')}</p>
                <input inputMode="numeric" autoComplete="one-time-code" aria-label={t('emailCode')} placeholder={t('emailCode')} className={input} value={code} onChange={(e) => setCode(e.target.value)} />
                <button type="submit" className={outline} disabled={busy || !code.trim()}>{t('signIn')}</button>
              </form>
            )}
          </>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    </Card>
  )
}
