import { RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { VolumeSlider } from '@/features/audio/components/VolumeSlider'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { NotificationSettings } from '@/features/settings/components/NotificationSettings'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'

// Uploaded files are kept: reset affects preferences only
const handleReset = () => {
  AudioEngine.stop()
  useChimeStore.getState().resetChimes()
  useCountdownStore.getState().resetCountdown()
  usePlaylistStore.getState().resetPlaylist()
  useAudioStore.getState().resetVolumes()
  useAudioStore.getState().setAudioArmed(false)
  toast.success('Настройки сброшены')
}

export const SettingsPage = () => (
  <div className="flex max-w-xl flex-col gap-4">
    <Card>
      <CardHeader>
        <CardTitle>Уведомления</CardTitle>
      </CardHeader>
      <CardContent>
        <NotificationSettings />
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Звук</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <VolumeSlider channel="chime" />
        <VolumeSlider channel="music" />
      </CardContent>
    </Card>
    <Button variant="destructive" className="self-start" onClick={handleReset}>
      <RotateCcw />
      Сбросить настройки
    </Button>
  </div>
)
