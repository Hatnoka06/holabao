import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { clearReports, removeReport, reportsText, useReports } from '../lib/reports'
import { useSettings } from '../settings'
import { outline, primary } from './button'
import { Card } from './Page'

/** Hồ sơ: các lỗi nội dung đã ghi, sao chép để gửi người soạn bài */
export default function ReportsList() {
  const { t, lang } = useSettings()
  const reports = useReports()
  const [copied, setCopied] = useState(false)
  const { hash } = useLocation()
  const has = reports.length > 0
  // Mở từ nút "Xem các lỗi đã báo" thì cuộn thẳng tới danh sách
  useEffect(() => {
    if (hash === '#reports' && has) document.getElementById('reports')?.scrollIntoView({ block: 'start' })
  }, [hash, has])
  if (!has) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reportsText(reports))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <Card>
      <h2 id="reports" className="mb-1 scroll-mt-20 text-xl font-extrabold">{t('reports')} <span className="num text-text-muted">({reports.length})</span></h2>
      <p className="mb-3 text-base text-text-muted">{t('reportsHelp')}</p>
      <ul className="flex flex-col gap-2">
        {reports.map((r) => (
          <li key={r.id} className="flex items-start gap-2 rounded-xl border border-line p-3">
            <div className="min-w-0 flex-1">
              <Link to={r.path} className="text-sm font-bold underline">{r.place}</Link>
              <p className="break-words whitespace-pre-wrap">{r.note}</p>
              <p className="num text-xs text-text-muted">{new Date(r.at).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB')}</p>
            </div>
            <button type="button" aria-label={`${t('delete')}: ${r.note.slice(0, 30)}`} className="flex size-11 shrink-0 items-center justify-center rounded-xl text-text-muted hover:bg-wrong/10" onClick={() => removeReport(r.id)}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={primary} onClick={() => void copy()}>{t(copied ? 'reportsCopied' : 'reportsCopy')}</button>
        <button type="button" className={outline} onClick={() => window.confirm(t('reportsClearAsk')) && clearReports()}>{t('reportsClear')}</button>
      </div>
    </Card>
  )
}
