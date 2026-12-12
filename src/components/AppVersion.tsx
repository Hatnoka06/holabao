import { useState } from 'react'
import { useSettings } from '../settings'
import { outline } from './button'
import { Card } from './Page'

type State = 'idle' | 'checking' | 'downloading' | 'latest' | 'offline'

/** Cho biết máy đang chạy bản nào và tự kéo bản mới khi người dùng bấm */
export default function AppVersion() {
  const { t, lang } = useSettings()
  const [state, setState] = useState<State>('idle')
  const built = new Date(__BUILD__).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' })

  const check = async () => {
    if (!navigator.onLine) return setState('offline')
    setState('checking')
    const sw = navigator.serviceWorker
    const reg = await sw?.getRegistration().catch(() => undefined)
    if (!reg) {
      // Không có bộ nhớ đệm offline: tải lại là có bản mới
      return location.reload()
    }
    try {
      await reg.update()
    } catch {
      return setState('offline')
    }
    const next = reg.installing ?? reg.waiting
    if (!next) return setState('latest')
    setState('downloading')
    // Bản mới tự kích hoạt (skipWaiting); kích hoạt xong thì mở lại để chạy mã mới
    sw.addEventListener('controllerchange', () => location.reload(), { once: true })
    next.postMessage({ type: 'SKIP_WAITING' })
  }

  const note = { idle: '', checking: t('checkingUpdate'), downloading: t('downloadingUpdate'), latest: t('latestVersion'), offline: t('updateOffline') }[state]
  return (
    <Card className="flex flex-col gap-2">
      <p><span className="text-text-muted">{t('appVersion')}: </span><b className="num">{built}</b></p>
      <button type="button" className={outline} disabled={state === 'checking' || state === 'downloading'} onClick={() => void check()}>{t('checkUpdate')}</button>
      {note && <p role="status" className="text-base">{note}</p>}
    </Card>
  )
}
