import { useState } from 'react'
import { COUNTDOWN_CONSTANTS } from '@/features/countdown/consts/COUNTDOWN_CONSTANTS'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

export const NotifyMinutesField = () => {
  const [draft, setDraft] = useState(() => String(useCountdownStore.getState().notifyMinutes))

  const handleCommit = () => {
    const { notifyMinutes, setNotifyMinutes } = useCountdownStore.getState()
    const minutes = Number(draft)
    if (!draft || Number.isNaN(minutes)) {
      setDraft(String(notifyMinutes))
      return
    }
    setNotifyMinutes(minutes)
    setDraft(String(useCountdownStore.getState().notifyMinutes))
  }

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="notify-minutes">
        Уведомить за N минут ({COUNTDOWN_CONSTANTS.NOTIFY_MIN}–{COUNTDOWN_CONSTANTS.NOTIFY_MAX})
      </Label>
      <Input
        id="notify-minutes"
        type="number"
        inputMode="numeric"
        min={COUNTDOWN_CONSTANTS.NOTIFY_MIN}
        max={COUNTDOWN_CONSTANTS.NOTIFY_MAX}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={handleCommit}
        onKeyDown={(event) => event.key === 'Enter' && handleCommit()}
      />
    </div>
  )
}
