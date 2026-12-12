import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { addReport } from '../lib/reports'
import { useSettings } from '../settings'
import { outline, primary } from './button'

/** Nút nhỏ cuối bài: thấy nội dung sai thì ghi lại, xem và gửi ở Hồ sơ */
export default function ReportIssue({ place }: { place: string }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(false)

  if (sent)
    return (
      <p role="status" className="text-center text-base">
        {t('reportSaved')} <Link to="/profile#reports" className="font-bold underline">{t('reportsSeeAll')}</Link>
      </p>
    )
  if (!open)
    return (
      <button type="button" className="min-h-11 self-center text-sm font-bold text-text-muted underline" onClick={() => setOpen(true)}>
        {t('reportOpen')}
      </button>
    )
  return (
    <form
      className="flex flex-col gap-2 rounded-card border border-line bg-card p-4"
      onSubmit={(e) => {
        e.preventDefault()
        addReport(pathname, place, note)
        setSent(true)
      }}
    >
      <label htmlFor="report-note" className="font-bold">{t('reportLabel')}</label>
      <textarea id="report-note" autoFocus required rows={3} value={note} onChange={(e) => setNote(e.target.value)}
        placeholder={t('reportPlaceholder')} className="rounded-xl border-2 border-line bg-transparent p-3" />
      <div className="flex justify-end gap-2">
        <button type="button" className={outline} onClick={() => setOpen(false)}>{t('cancel')}</button>
        <button type="submit" className={primary} disabled={!note.trim()}>{t('reportSave')}</button>
      </div>
    </form>
  )
}
