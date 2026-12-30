import { useSyncExternalStore } from 'react'
import { COUNTDOWN_CONSTANTS } from '@/features/countdown/consts/COUNTDOWN_CONSTANTS'
import { selectEffectiveTarget, useCountdownStore } from '@/features/countdown/store/countdownStore'
import { splitRemaining } from '@/shared/utils/time'

const subscribe = (onChange: () => void) => {
  const intervalId = window.setInterval(onChange, COUNTDOWN_CONSTANTS.TICK_MS)
  return () => window.clearInterval(intervalId)
}

export const useRemainingTime = () => {
  const targetAt = useCountdownStore(selectEffectiveTarget)
  // A primitive snapshot re-renders only when the displayed second changes
  const totalSeconds = useSyncExternalStore(subscribe, () =>
    Math.ceil(Math.max(0, new Date(targetAt).getTime() - Date.now()) / 1000),
  )

  return { targetAt, ...splitRemaining(totalSeconds * 1000) }
}
