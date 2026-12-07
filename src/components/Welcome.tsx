import { continueAsGuest } from '../lib/cloud'
import { useSettings } from '../settings'
import Art, { Mascot } from './Art'
import SignInForm from './SignInForm'

/** Màn mở app khi chưa đăng nhập: đăng nhập một lần, sau đó tiến độ tự lưu */
export default function Welcome() {
  const { t, study } = useSettings()
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8">
      <div className="page-in flex w-full max-w-sm flex-col gap-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <Art name="logo/holabao-lockup" size={200} />
          <Mascot lang={study} mood="hello" size={96} />
          <h1 className="text-2xl font-extrabold">{t('welcomeTitle')}</h1>
          <p className="text-text-muted">{t('welcomeHelp')}</p>
        </div>
        <div className="rounded-card border border-line bg-card p-4">
          <SignInForm />
        </div>
        <button type="button" className="min-h-11 self-center text-sm font-bold text-text-muted underline" onClick={continueAsGuest}>
          {t('continueAsGuest')}
        </button>
      </div>
    </main>
  )
}
