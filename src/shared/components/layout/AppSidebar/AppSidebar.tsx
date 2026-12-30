import { BellRing, Menu } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/shared/components/ui/sidebar'
import { NAV_ITEMS } from '@/shared/constants/NAV_ITEMS'
import { useIsMobile } from '@/shared/hooks/use-mobile'
import { cn } from '@/shared/lib/utils'

export const AppSidebar = () => {
  const { pathname } = useLocation()
  const isMobile = useIsMobile()
  const { open, toggleSidebar } = useSidebar()

  const handleToggleSidebar = () => {
    toggleSidebar()
  }

  return (
    <Sidebar
      collapsible="none"
      className={cn(
        'sticky top-0 h-svh overflow-hidden border-r transition-[width] duration-300 ease-in-out',
        isMobile && 'hidden',
        open ? 'w-64' : 'w-24',
      )}
    >
      <SidebarHeader className="flex-row items-center gap-2 overflow-hidden px-4 py-6 text-lg font-semibold">
        <div className="flex min-w-0 items-center gap-2">
          <BellRing className="text-gold size-6 shrink-0" />
          <span
            className={cn(
              'overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-300 ease-in-out',
              open ? 'max-w-32 opacity-100' : 'max-w-0 opacity-0',
            )}
          >
            Куранты
          </span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="ml-auto shrink-0"
          aria-label={open ? 'Свернуть меню' : 'Развернуть меню'}
          aria-expanded={open}
          onClick={handleToggleSidebar}
        >
          <Menu />
        </Button>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <nav aria-label="Основная навигация">
          <SidebarMenu>
            {NAV_ITEMS.map(({ path, label, Icon }) => (
              <SidebarMenuItem key={path}>
                <SidebarMenuButton asChild size="lg" isActive={pathname === path} tooltip={label}>
                  <NavLink to={path} aria-label={label}>
                    <Icon />
                    <span
                      className={cn(
                        'overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-300 ease-in-out',
                        open ? 'max-w-40 opacity-100' : 'max-w-0 opacity-0',
                      )}
                    >
                      {label}
                    </span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </Sidebar>
  )
}
