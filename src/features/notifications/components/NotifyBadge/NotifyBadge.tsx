import { Bell } from 'lucide-react'
import { Link } from 'react-router'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { ROUTES } from '@/shared/constants/routes'

export const NotifyBadge = () => {
  const notifyMinutes = useCountdownStore((state) => state.notifyMinutes)

  return (
    <Link to={ROUTES.SETTINGS} className="flex w-fit items-center gap-2 text-sm hover:underline">
      <Bell className="size-4 shrink-0" />
      Уведомление за {notifyMinutes} мин
    </Link>
  )
}
