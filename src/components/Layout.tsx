import { NavLink, Outlet } from 'react-router'
import { useSettings } from '../settings'
import Icon, { type IconName } from './Icon'

const ITEMS: { to: string; key: IconName }[] = [
  { to: '/', key: 'today' },
  { to: '/path', key: 'path' },
  { to: '/review', key: 'review' },
  { to: '/dictionary', key: 'dictionary' },
  { to: '/profile', key: 'profile' },
]

export default function Layout() {
  const { t } = useSettings()
  return (
    <div className="mx-auto min-h-dvh max-w-[1100px] md:flex">
      <main className="min-w-0 flex-1 px-4 pt-6 pb-28 md:order-2 md:px-8 md:pb-8">
        <Outlet />
      </main>
      {/* Điện thoại: thanh dưới. Máy tính: thanh bên trái. */}
      <nav
        aria-label={t('mainNav')}
        className="fixed inset-x-0 bottom-0 z-10 border-t-2 border-line bg-card pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:order-1 md:h-dvh md:w-52 md:shrink-0 md:border-t-0 md:border-r-2 md:p-3"
      >
        <p className="hidden px-3 py-3 text-2xl font-extrabold md:block">Holabao</p>
        <ul className="grid grid-cols-5 md:flex md:flex-col md:gap-1">
          {ITEMS.map(({ to, key }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-bold aria-[current=page]:bg-primary aria-[current=page]:text-ink-on-color md:min-h-12 md:flex-row md:justify-start md:gap-3 md:rounded-2xl md:px-3 md:text-base"
              >
                <Icon name={key} />
                {t(key)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
