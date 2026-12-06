import { Link, useLocation } from 'react-router'
import { useSettings } from '../settings'

const SKILLS = ['vocabulary', 'grammar', 'reading', 'writing', 'listening', 'speaking', 'test'] as const

/** Đổi mục ngay trong bài, khỏi quay lại Lộ trình (máy rộng đã có thanh bên nhưng thanh bên chỉ trỏ Unit đang học) */
export default function UnitNav({ unitId }: { unitId: string }) {
  const { t } = useSettings()
  const { pathname } = useLocation()
  return (
    <nav aria-label={t('showSkills')} className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1">
      {SKILLS.map((skill) => {
        const to = skill === 'vocabulary' ? `/lesson/${unitId}` : `/unit/${unitId}/${skill}`
        const on = pathname === to
        return (
          <Link key={skill} to={to} aria-current={on ? 'page' : undefined} className={`flex min-h-11 shrink-0 items-center rounded-button border-2 px-4 text-sm font-bold ${on ? 'selected border-accent' : 'border-line bg-card'}`}>
            {t(skill)}
          </Link>
        )
      })}
    </nav>
  )
}
