import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { tickCountdown } from '@/features/countdown/utils/runCountdownCycle'
import { ROUTES } from '@/shared/constants/routes'

export const useCountdownRuntime = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const wasCelebratingRef = useRef(false)

  useEffect(() => {
    const tick = () => tickCountdown(() => void navigate(ROUTES.CELEBRATION))
    tick()
    const ticker = new Worker(new URL('../utils/ticker.worker.ts', import.meta.url), { type: 'module' })
    ticker.onmessage = tick
    return () => ticker.terminate()
  }, [navigate])

  // Leaving the celebration screen by any route schedules the next countdown
  useEffect(() => {
    if (pathname === ROUTES.CELEBRATION) {
      wasCelebratingRef.current = true
      return
    }
    if (!wasCelebratingRef.current) return

    wasCelebratingRef.current = false
    const { phase, finishCycle } = useCountdownStore.getState()
    if (phase === 'celebration') finishCycle()
  }, [pathname])
}
