import { Menu } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { useSidebar } from '@/shared/components/ui/sidebar'

export const SidebarToggleButton = () => {
  const { open, toggleSidebar } = useSidebar()

  const handleToggleSidebar = () => {
    toggleSidebar()
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="mt-0.5 hidden shrink-0 md:inline-flex"
      aria-label={open ? 'Свернуть меню' : 'Развернуть меню'}
      aria-expanded={open}
      onClick={handleToggleSidebar}
    >
      <Menu />
    </Button>
  )
}
