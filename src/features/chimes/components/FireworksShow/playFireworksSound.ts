import fireworksSoundSrc from '@/assets/sounds/fireworks.mp3'
import { AudioEngine } from '@/features/audio/services/AudioEngine'

const FIREWORKS_FALLBACK_MS = 20_000
const FIREWORKS_END_PAD_MS = 250

type FireworksSound = {
  finished: Promise<void>
  retry: () => void
  stop: () => void
}

// Separate element so the salute can play together with the playlist track
export const startFireworksSound = (volume: number): FireworksSound => {
  const element = AudioEngine.getSaluteElement()

  let timeoutId = 0
  let stopped = false
  let started = false
  let settle: (() => void) | undefined

  const finished = new Promise<void>((resolve) => {
    settle = resolve
  })

  const finish = () => {
    window.clearTimeout(timeoutId)
    element.onloadedmetadata = null
    settle?.()
    settle = undefined
  }

  const waitForFallback = (delayMs: number) => {
    window.clearTimeout(timeoutId)
    timeoutId = window.setTimeout(finish, delayMs)
  }

  const play = () => {
    if (stopped || started) return

    void AudioEngine.playSalute(fireworksSoundSrc, volume)
      .then(() => {
        if (stopped) return
        started = true
        element.onended = finish

        const scheduleStop = () => {
          const durationMs =
            Number.isFinite(element.duration) && element.duration > 0
              ? element.duration * 1000 + FIREWORKS_END_PAD_MS
              : FIREWORKS_FALLBACK_MS
          waitForFallback(durationMs)
        }

        if (Number.isFinite(element.duration) && element.duration > 0) {
          scheduleStop()
        } else {
          element.onloadedmetadata = scheduleStop
          waitForFallback(FIREWORKS_FALLBACK_MS)
        }
      })
      .catch(() => {
        if (!stopped && !started) waitForFallback(FIREWORKS_FALLBACK_MS)
      })
  }

  play()

  return {
    finished,
    retry: () => {
      if (stopped || started) return
      window.clearTimeout(timeoutId)
      play()
    },
    stop: () => {
      stopped = true
      AudioEngine.stopSalute()
      finish()
    },
  }
}
