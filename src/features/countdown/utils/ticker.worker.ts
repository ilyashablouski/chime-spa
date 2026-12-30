import { COUNTDOWN_CONSTANTS } from '@/features/countdown/consts/COUNTDOWN_CONSTANTS'

// Worker timers keep their pace in hidden tabs, unlike main thread intervals
setInterval(() => self.postMessage(null), COUNTDOWN_CONSTANTS.TICK_MS)
