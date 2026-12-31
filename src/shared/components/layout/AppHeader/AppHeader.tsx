import { BellRing, Settings } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { SidebarToggleButton } from '@/shared/components/layout/SidebarToggleButton'
import { NAV_ITEMS } from '@/shared/constants/NAV_ITEMS'
import { ROUTES } from '@/shared/constants/routes'

export const AppHeader = () => {
  const { pathname } = useLocation()
  const current = NAV_ITEMS.find((item) => item.path === pathname) ?? NAV_ITEMS[0]

  return (
    <header>
      <div className="mb-4 flex items-center justify-between md:hidden">
        <p className="flex items-center gap-2 font-semibold">
          <BellRing className="text-gold size-5" />
          Куранты
        </p>
        <Link to={ROUTES.SETTINGS} aria-label="Настройки" className="p-2">
          <Settings className="size-5" />
        </Link>
      </div>
      <div className="flex items-start gap-2">
        <SidebarToggleButton />
        {pathname === ROUTES.TREE ? (
          <h1 className="flex min-w-0 flex-wrap items-baseline gap-x-2 text-2xl font-semibold">
            {current.label}
            <span className="text-muted-foreground text-sm font-normal">- {current.subtitle}</span>
          </h1>
        ) : (
          <div>
            <h1 className="text-2xl font-semibold">{current.label}</h1>
            <p className="text-muted-foreground text-sm">{current.subtitle}</p>
          </div>
        )}
      </div>
    </header>
  )
}
