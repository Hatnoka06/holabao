import { useSettings } from '../settings'
import { Mascot } from './Art'

export default function Loading() {
  const { t, study } = useSettings()
  return (
    <div role="status" className="flex flex-col items-center gap-2 py-10">
      <Mascot lang={study} mood="thinking" />
      <p>{t('loading')}</p>
    </div>
  )
}
