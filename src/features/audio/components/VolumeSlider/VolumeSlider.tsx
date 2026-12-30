import { AudioEngine, type AudioChannel } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { Slider } from '@/shared/components/ui/slider'

type VolumeSliderProps = {
  channel: AudioChannel
}

const LABELS: Record<AudioChannel, string> = { chime: 'Громкость боя', music: 'Громкость музыки' }

export const VolumeSlider = ({ channel }: VolumeSliderProps) => {
  const volume = useAudioStore((state) => (channel === 'chime' ? state.chimeVolume : state.musicVolume))

  const handleChange = ([percent]: number[]) => {
    const nextVolume = percent / 100
    const { setChimeVolume, setMusicVolume } = useAudioStore.getState()
    if (channel === 'chime') setChimeVolume(nextVolume)
    else setMusicVolume(nextVolume)
    AudioEngine.setVolume(channel, nextVolume)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span>{LABELS[channel]}</span>
        <span className="text-muted-foreground tabular-nums">{Math.round(volume * 100)}%</span>
      </div>
      <Slider aria-label={LABELS[channel]} value={[volume * 100]} max={100} step={5} onValueChange={handleChange} />
    </div>
  )
}
