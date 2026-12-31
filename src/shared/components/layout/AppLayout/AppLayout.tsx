import { Outlet } from 'react-router'
import { AppHeader } from '@/shared/components/layout/AppHeader'
import { AppSidebar } from '@/shared/components/layout/AppSidebar'
import { MobileNav } from '@/shared/components/layout/MobileNav'
import { SidebarProvider } from '@/shared/components/ui/sidebar'
import { TooltipProvider } from '@/shared/components/ui/tooltip'

export const AppLayout = () => (
  <TooltipProvider>
    <SidebarProvider>
      <AppSidebar />
      <main className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-4 px-4 pt-20 pb-24 md:px-8 md:pt-32 md:pb-8">
        <AppHeader />
        <Outlet />
      </main>
      <MobileNav />
    </SidebarProvider>
  </TooltipProvider>
)
