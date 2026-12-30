import { Play } from 'lucide-react'
import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { Button } from '@/shared/components/ui/button'

export const DemoCountdownButton = () => {
  const startDemo = useCountdownStore((state) => state.startDemo)

  const handleClick = async () => {
    AudioEngine.stop()
    usePlaylistStore.getState().setPlayback({ currentTrackId: null, isPlaying: false })
    // The click is a user gesture, so sound can be unlocked for an armed user
    if (useAudioStore.getState().audioArmed) await AudioEngine.arm().catch(() => undefined)
    startDemo()
    toast('Демо-отсчёт на 15 секунд запущен')
  }

  return (
    <Button variant="outline" size="lg" className="max-md:h-8 max-md:px-2 max-md:text-xs" onClick={handleClick}>
      <Play />
      Демо 15 секунд
    </Button>
  )
}
