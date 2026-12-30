import { Volume2, VolumeX } from 'lucide-react'
import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { Button } from '@/shared/components/ui/button'

export const ArmAudioButton = () => {
  const audioArmed = useAudioStore((state) => state.audioArmed)
  const setAudioArmed = useAudioStore((state) => state.setAudioArmed)

  const handleClick = async () => {
    if (audioArmed) {
      setAudioArmed(false)
      return
    }

    try {
      await AudioEngine.arm()
      setAudioArmed(true)
      toast.success('Звук к бою включён')
    } catch {
      toast.error('Браузер не разрешил воспроизведение')
    }
  }

  return (
    <Button
      variant={audioArmed ? 'secondary' : 'default'}
      size="lg"
      className="max-md:h-8 max-md:px-2 max-md:text-xs"
      aria-pressed={audioArmed}
      onClick={handleClick}
    >
      {audioArmed ? <Volume2 /> : <VolumeX />}
      {audioArmed ? 'Звук к бою включён' : 'Включить звук к бою'}
    </Button>
  )
}
