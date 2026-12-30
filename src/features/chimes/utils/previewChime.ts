import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'

export const previewChime = async (chimeId: string) => {
  if (useCountdownStore.getState().phase === 'chiming') {
    toast('Идёт бой курантов')
    return
  }

  usePlaylistStore.getState().setPlayback({ isPlaying: false })

  try {
    await AudioEngine.play(chimeId, { channel: 'chime', volume: useAudioStore.getState().chimeVolume })
  } catch {
    toast.error('Не удалось воспроизвести бой')
  }
}
