import { useEffect, useState } from 'react'
import { useSettings } from '../settings'
import { Card } from './Page'

type InstallPrompt = Event & { prompt: () => Promise<unknown> }

export default function InstallGuide() {
  const { t } = useSettings()
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)

  // Chrome/Edge/Android cho phép hiện nút cài đặt; iPhone thì không
  useEffect(() => {
    const capture = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallPrompt)
    }
    addEventListener('beforeinstallprompt', capture)
    return () => removeEventListener('beforeinstallprompt', capture)
  }, [])

  return (
    <Card>
      <h2 className="mb-2 text-xl font-extrabold">{t('installTitle')}</h2>
      <p className="mb-2">{t('installIos')}</p>
      <p>{t('installAndroid')}</p>
      {prompt && (
        <button
          type="button"
          onClick={() => void prompt.prompt().finally(() => setPrompt(null))}
          className="mt-3 min-h-11 rounded-2xl bg-primary px-6 font-bold text-ink-on-color"
        >
          {t('installButton')}
        </button>
      )}
    </Card>
  )
}
