import { cloudReady, signOut, syncNow, useCloud } from '../lib/cloud'
import { useSettings } from '../settings'
import { outline } from './button'
import { Card } from './Page'
import SignInForm from './SignInForm'

export default function Account() {
  const { t, lang } = useSettings()
  const { email, status, syncedAt } = useCloud()
  if (!cloudReady) return null

  return (
    <Card>
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-extrabold">{t('account')}</h2>
        {email ? (
          <>
            <p className="font-bold break-all">{email}</p>
            <p>{t('autoSaveHelp')}</p>
            <p role="status" className="text-sm text-text-muted">
              {status === 'syncing' ? t('syncing') : status === 'error' ? t('syncError') : status === 'otherUser' ? t('syncOtherUser') : syncedAt ? `${t('syncedAt')} ${new Date(syncedAt).toLocaleString(lang)}` : ''}
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={outline} disabled={status === 'syncing'} onClick={() => void syncNow()}>{t('syncNow')}</button>
              <button type="button" className={outline} onClick={() => window.confirm(t('signOutAsk')) && void signOut()}>{t('signOut')}</button>
            </div>
          </>
        ) : (
          <>
            <p>{t('signInHelp')}</p>
            <SignInForm />
          </>
        )}
      </div>
    </Card>
  )
}
