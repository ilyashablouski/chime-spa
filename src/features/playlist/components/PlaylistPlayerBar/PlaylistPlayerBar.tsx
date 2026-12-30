import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { VolumeSlider } from '@/features/audio/components/VolumeSlider'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { findActivePlaylist, playNextTrack, playPreviousTrack, togglePlayback } from '@/features/playlist/utils/playlistPlayer'
import { Button } from '@/shared/components/ui/button'

export const PlaylistPlayerBar = () => {
  const playlistId = usePlaylistStore((state) => state.playlistId)
  const currentTrackId = usePlaylistStore((state) => state.currentTrackId)
  const isPlaying = usePlaylistStore((state) => state.isPlaying)
  const uploads = useAudioStore((state) => state.uploads)
  const playlist = findActivePlaylist(playlistId, uploads)
  const currentTrack = playlist.tracks.find((track) => track.id === currentTrackId)
  const isEmpty = playlist.tracks.length === 0

  return (
    <div className="bg-card flex flex-col gap-3 rounded-xl border p-4">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{currentTrack?.title ?? 'Ничего не играет'}</p>
          <p className="text-muted-foreground truncate text-xs">{playlist.title}</p>
        </div>
        <Button size="icon-lg" variant="secondary" aria-label="Предыдущий трек" disabled={isEmpty} onClick={() => void playPreviousTrack()}>
          <SkipBack />
        </Button>
        <Button size="icon-lg" aria-label={isPlaying ? 'Пауза' : 'Играть'} disabled={isEmpty} onClick={() => void togglePlayback()}>
          {isPlaying ? <Pause /> : <Play />}
        </Button>
        <Button size="icon-lg" variant="secondary" aria-label="Следующий трек" disabled={isEmpty} onClick={() => void playNextTrack()}>
          <SkipForward />
        </Button>
      </div>
      <VolumeSlider channel="music" />
    </div>
  )
}
