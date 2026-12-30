import { NavLink } from 'react-router'
import { MOBILE_NAV_ITEMS } from '@/shared/constants/NAV_ITEMS'
import { cn } from '@/shared/lib/utils'

export const MobileNav = () => (
  <nav
    aria-label="Основная навигация"
    className="bg-sidebar fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t pb-[env(safe-area-inset-bottom)] md:hidden"
  >
    {MOBILE_NAV_ITEMS.map(({ path, shortLabel, Icon }) => (
      <NavLink
        key={path}
        to={path}
        className={({ isActive }) =>
          cn('flex flex-col items-center gap-1 py-2 text-[11px]', isActive ? 'text-primary' : 'text-muted-foreground')
        }
      >
        <Icon className="size-5" />
        {shortLabel}
      </NavLink>
    ))}
  </nav>
)
