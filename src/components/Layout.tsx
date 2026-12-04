import { NavLink, Outlet, useLocation } from 'react-router'
import { useSettings } from '../settings'
import Art, { Icon } from './Art'

const ITEMS = [
  { to: '/', key: 'today', icon: 'home' },
  { to: '/path', key: 'path', icon: 'path' },
  { to: '/review', key: 'review', icon: 'review' },
  { to: '/dictionary', key: 'dictionary', icon: 'dictionary' },
  { to: '/profile', key: 'profile', icon: 'profile' },
] as const

export default function Layout() {
  const { t } = useSettings()
  const { pathname } = useLocation()
  return (
    <div className="mx-auto min-h-dvh max-w-[1200px] md:flex">
      <main className="min-w-0 flex-1 px-4 pt-4 pb-32 md:order-2 md:px-6 md:pt-6 md:pb-8">
        {/* Đổi màn thì hiện nhẹ vào */}
        <div key={pathname} className="page-in">
          <Outlet />
        </div>
      </main>
      {/* Điện thoại: thanh dưới. Máy tính: thanh bên trái. */}
      <nav
        aria-label={t('mainNav')}
        className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:sticky md:top-0 md:order-1 md:h-dvh md:w-56 md:shrink-0 md:border-t-0 md:border-r md:p-3"
      >
        <p className="hidden px-1 pt-2 pb-4 md:block" role="img" aria-label="Holabao">
          <Art name="logo/holabao-lockup" size={180} />
        </p>
        <ul className="grid grid-cols-5 gap-1 md:flex md:flex-col">
          {ITEMS.map(({ to, key, icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className="navlink flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-bold md:min-h-12 md:flex-row md:justify-start md:gap-3 md:px-3 md:text-base"
              >
                <Icon name={icon} size={36} />
                {t(key)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
