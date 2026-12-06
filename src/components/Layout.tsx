import { useLiveQuery } from 'dexie-react-hooks'
import { Suspense } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { db } from '../lib/db'
import { dayKey, streak } from '../lib/progress'
import { useCurrentUnit } from '../lib/useCurrentUnit'
import { useSettings } from '../settings'
import Art, { Icon, Mascot } from './Art'
import Loading from './Loading'

type Item = { to: string; key: string; icon: string; match?: (path: string) => boolean }

// Điện thoại: 5 mục cho dễ bấm. "Luyện tập" gồm ôn thẻ, kiểm tra nhanh, lỗi sai và các kỹ năng
const PHONE: Item[] = [
  { to: '/', key: 'today', icon: 'home', match: (p) => p === '/' },
  { to: '/path', key: 'path', icon: 'path', match: (p) => p.startsWith('/path') },
  { to: '/practice', key: 'practice', icon: 'quiz', match: (p) => /^\/(practice|review|unit|lesson)/.test(p) },
  { to: '/dictionary', key: 'dictionary', icon: 'dictionary', match: (p) => p.startsWith('/dictionary') },
  { to: '/profile', key: 'profile', icon: 'profile', match: (p) => p.startsWith('/profile') },
]

export default function Layout() {
  const { t } = useSettings()
  const { pathname, search } = useLocation()
  const unit = useCurrentUnit()
  const here = pathname + search
  const skill = (key: string) => (unit ? (key === 'vocabulary' ? `/lesson/${unit.id}` : `/unit/${unit.id}/${key}`) : '/path')
  // Máy tính có chỗ: mỗi tính năng một mục
  const desk: Item[][] = [
    [
      { to: '/', key: 'today', icon: 'home' },
      { to: skill('vocabulary'), key: 'vocabulary', icon: 'vocabulary', match: (p) => p.startsWith('/lesson') },
      { to: skill('grammar'), key: 'grammar', icon: 'grammar', match: (p) => p.endsWith('/grammar') },
      { to: skill('reading'), key: 'readTranslate', icon: 'reading', match: (p) => p.endsWith('/reading') },
      { to: skill('writing'), key: 'writing', icon: 'writing', match: (p) => p.endsWith('/writing') },
      { to: skill('listening'), key: 'listening', icon: 'listening', match: (p) => p.endsWith('/listening') },
      { to: skill('speaking'), key: 'speaking', icon: 'listening', match: (p) => p.endsWith('/speaking') },
      { to: skill('test'), key: 'unitTest', icon: 'mock-exam', match: (p) => p.endsWith('/test') },
    ],
    [
      { to: '/practice', key: 'practice', icon: 'quiz', match: (p) => p === '/practice' },
      { to: '/practice/quiz', key: 'quickQuiz', icon: 'report' },
      { to: '/review', key: 'review', icon: 'review' },
      { to: '/practice/quiz?mode=mistakes', key: 'mistakesQuiz', icon: 'mistakes' },
    ],
    [
      { to: '/dictionary', key: 'dictionary', icon: 'dictionary' },
      { to: '/path', key: 'path', icon: 'path' },
      { to: '/profile', key: 'profile', icon: 'profile' },
    ],
  ]
  const active = (item: Item) => (item.match ? item.match(pathname) : here === item.to)
  return (
    <div className="min-h-dvh">
      <main className="min-w-0 px-4 pt-4 pb-32 lg:ml-64 md:px-8 md:pt-6 lg:pb-10">
        {/* Đổi màn thì hiện nhẹ vào */}
        <div key={pathname} className="page-in mx-auto max-w-[1600px]">
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <nav aria-label={t('mainNav')}>
        <ul className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 gap-1 border-t border-line bg-card px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:px-[max(0.25rem,calc(50%-18rem))] lg:hidden">
          {PHONE.map((item) => (
            <li key={item.to}>
              <Link to={item.to} aria-current={active(item) ? 'page' : undefined} className="navlink flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-bold">
                <Icon name={item.icon} size={36} />
                {t(item.key as 'today')}
              </Link>
            </li>
          ))}
        </ul>
        <div className="fixed top-0 left-0 z-10 hidden h-lvh w-64 flex-col gap-1 overflow-y-auto border-r border-line bg-card px-3 py-4 lg:flex">
          <Link to="/" className="mb-3 block px-2 pt-1" aria-label="Holabao">
            <Art name="logo/holabao-lockup" size={170} />
          </Link>
          {desk.map((group, i) => (
            <ul key={i} className={`flex flex-col gap-0.5 ${i ? 'mt-2 border-t border-line pt-2' : ''}`}>
              {group.map((item) => (
                <li key={item.key}>
                  <Link to={item.to} aria-current={active(item) ? 'page' : undefined} className="navlink flex min-h-10 items-center gap-3 rounded-2xl px-2 text-[0.95rem] font-bold">
                    <Icon name={item.icon} size={32} />
                    {t(item.key as 'today')}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
          <Me />
        </div>
      </nav>
    </div>
  )
}

/** Dòng nhỏ cuối thanh bên: chuỗi ngày, XP, Cài đặt (gọn để không phải cuộn trên iPad) */
function Me() {
  const { t, study } = useSettings()
  const logs = useLiveQuery(() => db.dailyLog.toArray())
  const today = dayKey(new Date())
  const days = streak(new Set((logs ?? []).filter((l) => l.checkedIn).map((l) => l.date)), today)
  const xp = (logs ?? []).reduce((sum, l) => sum + l.xp, 0)
  return (
    <div className="mt-auto flex shrink-0 items-center gap-2 rounded-tile border border-line p-1.5">
      <Mascot lang={study} mood="happy" size={36} />
      <dl className="grid min-w-0 flex-1 grid-cols-2 gap-1 text-center">
        <div className="flex flex-col-reverse rounded-xl bg-tint-peach py-0.5 text-[var(--c-text-light)] dark:bg-tint-peach/15 dark:text-text">
          <dt className="text-[0.65rem] leading-tight">{t('dayStreak')}</dt>
          <dd className="num leading-tight font-bold">{days}</dd>
        </div>
        <div className="flex flex-col-reverse rounded-xl bg-tint-butter py-0.5 text-[var(--c-text-light)] dark:bg-tint-butter/15 dark:text-text">
          <dt className="text-[0.65rem] leading-tight">XP</dt>
          <dd className="num leading-tight font-bold">{xp}</dd>
        </div>
      </dl>
      <Link to="/settings" aria-label={t('settings')} className="flex size-11 shrink-0 items-center justify-center rounded-2xl hover:bg-line">
        <Icon name="settings" size={28} />
      </Link>
    </div>
  )
}
