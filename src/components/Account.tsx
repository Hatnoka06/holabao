import { useState, type FormEvent } from 'react'
import { adoptDevice, cloudReady, setPassword, signOut, syncNow, useCloud } from '../lib/cloud'
import { useSettings } from '../settings'
import { outline } from './button'
import { Card } from './Page'
import PasswordForm, { errorKey } from './PasswordForm'
import { EmailCode } from './Welcome'

export default function Account() {
  const { t, lang } = useSettings()
  const { email, status, syncedAt, detail } = useCloud()
  if (!cloudReady) return null

  return (
    <Card>
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-extrabold">{t('account')}</h2>
        {email ? (
          <>
            <p className="font-bold break-all">{email.endsWith('@users.holabao.app') ? email.split('@')[0] : email}</p>
            <p>{t('autoSaveHelp')}</p>
            <p role="status" className="text-base text-text-muted">
              {status === 'syncing' ? t('syncing') : status === 'error' ? t('syncError') : status === 'otherUser' ? t('syncOtherUser') : syncedAt ? `${t('syncedAt')} ${new Date(syncedAt).toLocaleString(lang)}` : ''}
            </p>
            {status === 'otherUser' && (
              <button type="button" className={outline} onClick={() => window.confirm(t('adoptDeviceAsk')) && void adoptDevice()}>{t('adoptDevice')}</button>
            )}
            {status === 'error' && detail && <p className="text-base break-all text-text-muted">{detail}</p>}
            <button type="button" className={outline} disabled={status === 'syncing'} onClick={() => void syncNow()}>{t('syncNow')}</button>
            <NewPassword />
            <button type="button" className={outline} onClick={() => window.confirm(t('signOutAsk')) && void signOut()}>{t('signOut')}</button>
          </>
        ) : (
          <>
            <p>{t('signInHelp')}</p>
            <PasswordForm />
            <EmailCode />
          </>
        )}
      </div>
    </Card>
  )
}

/** Đặt hoặc đổi mật khẩu (tài khoản cũ chỉ có email thì đặt để lần sau gõ email + mật khẩu) */
function NewPassword() {
  const { t } = useSettings()
  const [value, setValue] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (value.length < 6) return setNote(t('passwordShort'))
    setBusy(true)
    try {
      await setPassword(value)
      setValue('')
      setNote(t('passwordSaved'))
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e)
      const key = errorKey(message)
      setNote(key ? t(key) : message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <details className="rounded-2xl border border-line p-3">
      <summary className="min-h-11 cursor-pointer content-center font-bold">{t('setPassword')}</summary>
      <form className="mt-2 flex flex-col gap-2" onSubmit={(e) => void submit(e)}>
        <input type="password" autoComplete="new-password" aria-label={t('password')} placeholder={t('password')}
          className="min-h-12 rounded-2xl border-2 border-line bg-card px-3 font-bold" value={value} onChange={(e) => setValue(e.target.value)} />
        <button type="submit" className={outline} disabled={busy}>{t('savePassword')}</button>
        {note && <p role="status">{note}</p>}
      </form>
    </details>
  )
}
