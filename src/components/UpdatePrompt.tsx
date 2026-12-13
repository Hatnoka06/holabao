import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useSettings } from '../settings'
import { primary } from './button'

/** App mở lâu (cài trên điện thoại) vẫn tự hỏi bản mới: mỗi giờ và mỗi khi quay lại app */
function watch(_url: string, registration?: ServiceWorkerRegistration) {
  if (!registration) return
  const check = () => {
    if (navigator.onLine) registration.update().catch(() => {})
  }
  setInterval(check, 60 * 60 * 1000)
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check())
}

export default function UpdatePrompt() {
  const { t } = useSettings()
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({ onRegisteredSW: watch })
  // Bản mới tự kích hoạt (skipWaiting): trang đang mở vẫn chạy mã cũ, mời tải lại
  const [replaced, setReplaced] = useState(false)
  useEffect(() => {
    const sw = navigator.serviceWorker
    if (!sw?.controller) return
    const on = () => setReplaced(true)
    sw.addEventListener('controllerchange', on)
    return () => sw.removeEventListener('controllerchange', on)
  }, [])
  // Ứng dụng cài trên máy có thể để mở cả tuần: rời app rồi quay lại thì tự lên bản mới, không cần bấm
  useEffect(() => {
    if (!replaced) return
    let left = false
    const on = () => {
      if (document.visibilityState === 'hidden') left = true
      else if (left) location.reload()
    }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [replaced])
  if (!needRefresh && !replaced) return null
  return (
    <div role="status" className="rise fixed inset-x-0 bottom-20 z-20 flex justify-center px-4 lg:bottom-6">
      <button type="button" className={`${primary} shadow-lg`} onClick={() => (replaced ? location.reload() : updateServiceWorker(true))}>
        {t('updateReload')}
      </button>
    </div>
  )
}
