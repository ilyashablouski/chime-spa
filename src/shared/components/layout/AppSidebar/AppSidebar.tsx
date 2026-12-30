import { BellRing } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/shared/components/ui/sidebar'
import { NAV_ITEMS } from '@/shared/constants/NAV_ITEMS'

export const AppSidebar = () => {
  const { pathname } = useLocation()

  return (
    <Sidebar collapsible="none" className="sticky top-0 hidden h-svh border-r md:flex">
      <SidebarHeader className="flex-row items-center gap-2 px-4 py-6 text-lg font-semibold">
        <BellRing className="text-gold size-6" />
        Куранты
      </SidebarHeader>
      <SidebarContent className="px-3">
        <nav aria-label="Основная навигация">
          <SidebarMenu>
            {NAV_ITEMS.map(({ path, label, Icon }) => (
              <SidebarMenuItem key={path}>
                <SidebarMenuButton asChild size="lg" isActive={pathname === path}>
                  <NavLink to={path}>
                    <Icon />
                    <span>{label}</span>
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
