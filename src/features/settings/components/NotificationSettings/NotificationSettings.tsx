import { useState } from 'react'
import { NotifyMinutesField } from '@/features/settings/components/NotifyMinutesField'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { Button } from '@/shared/components/ui/button'
import { NotificationService } from '@/shared/services/NotificationService'

const PERMISSION_LABELS = {
  default: 'не запрошено',
  granted: 'разрешены',
  denied: 'запрещены в браузере, покажем уведомление внутри приложения',
  unsupported: 'не поддерживаются, покажем уведомление внутри приложения',
}

export const NotificationSettings = () => {
  const notifyMinutes = useCountdownStore((state) => state.notifyMinutes)
  const [permission, setPermission] = useState(() => NotificationService.getPermission())

  const handleRequest = async () => setPermission(await NotificationService.requestPermission())

  return (
    <div className="flex flex-col gap-4">
      {/* The key resets the draft when the stored value changes */}
      <NotifyMinutesField key={notifyMinutes} />
      <p className="text-muted-foreground text-sm">Уведомления браузера: {PERMISSION_LABELS[permission]}</p>
      {permission === 'default' ? (
        <Button variant="secondary" onClick={() => void handleRequest()}>
          Разрешить уведомления
        </Button>
      ) : null}
    </div>
  )
}
