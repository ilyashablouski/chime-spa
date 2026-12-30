import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { COUNTDOWN_CONSTANTS } from '@/features/countdown/consts/COUNTDOWN_CONSTANTS'
import { selectEffectiveTarget, useCountdownStore } from '@/features/countdown/store/countdownStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { playPlaylistFromStart } from '@/features/playlist/utils/playlistPlayer'
import { NotificationService } from '@/shared/services/NotificationService'
import { padTimeUnit, splitRemaining } from '@/shared/utils/time'

// The target may be changed or restarted while the chime is still playing
const isCurrentCycle = (key: string) => {
  const state = useCountdownStore.getState()
  return state.startedKey === key && selectEffectiveTarget(state) === key
}

const celebrate = async (key: string, onCelebrate: () => void) => {
  if (!isCurrentCycle(key)) return

  useCountdownStore.getState().setPhase('playlist')
  if (useAudioStore.getState().audioArmed) {
    await AudioEngine.arm().catch(() => undefined)
    await playPlaylistFromStart()
  }
  if (!isCurrentCycle(key)) return

  useCountdownStore.getState().setPhase('celebration')
  onCelebrate()
}

const startChime = async (key: string, onCelebrate: () => void) => {
  useCountdownStore.getState().markStarted(key)
  usePlaylistStore.getState().setPlayback({ currentTrackId: null, isPlaying: false })

  // Celebration must not start before the target moment
  const finish = () => {
    const delay = Math.max(0, new Date(key).getTime() - Date.now())
    window.setTimeout(() => void celebrate(key, onCelebrate), delay)
  }
  const finishSilently = (message: string) => {
    toast(message)
    window.setTimeout(finish, COUNTDOWN_CONSTANTS.LAST_SECONDS_LEAD_MS)
  }

  const { audioArmed, chimeVolume } = useAudioStore.getState()
  if (!audioArmed) {
    finishSilently('Куранты бьют! Звук к бою выключен')
    return
  }

  try {
    await AudioEngine.play(useChimeStore.getState().chimeId, { channel: 'chime', volume: chimeVolume, onEnded: finish })
  } catch {
    finishSilently('Куранты бьют! Браузер не дал включить звук')
  }
}

const notify = (remaining: number) => {
  const { days, hours, minutes, seconds } = splitRemaining(remaining)
  const time = `${padTimeUnit(days * 24 + hours)}:${padTimeUnit(minutes)}:${padTimeUnit(seconds)}`
  const title = 'Скоро бой курантов'
  const body = `Осталось ${time}`

  if (!NotificationService.show(title, body)) toast(title, { description: body, duration: 10_000 })
}

export const tickCountdown = (onCelebrate: () => void) => {
  const state = useCountdownStore.getState()
  const key = selectEffectiveTarget(state)
  const difference = new Date(key).getTime() - Date.now()

  if (state.phase !== 'waiting' || state.startedKey === key) return

  if (difference < -COUNTDOWN_CONSTANTS.STALE_MS) {
    state.finishCycle()
    return
  }

  if (difference > 0 && difference <= state.notifyMinutes * 60_000 && state.notifiedKey !== key) {
    state.markNotified(key)
    notify(difference)
  }

  if (difference <= 0) {
    void startChime(key, onCelebrate)
    return
  }

  if (useChimeStore.getState().chimeMode !== 'last-seconds') return

  // Start early enough for the selected recording to finish around the target moment
  void AudioEngine.getDurationMs(useChimeStore.getState().chimeId)
    .catch(() => COUNTDOWN_CONSTANTS.LAST_SECONDS_LEAD_MS)
    .then((durationMs) => {
      const latest = useCountdownStore.getState()
      if (latest.phase !== 'waiting' || latest.startedKey === key) return
      if (selectEffectiveTarget(latest) !== key) return
      if (new Date(key).getTime() - Date.now() <= durationMs) void startChime(key, onCelebrate)
    })
}
