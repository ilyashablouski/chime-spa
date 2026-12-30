import { Music, Volume2 } from 'lucide-react'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { findActivePlaylist, playTrack } from '@/features/playlist/utils/playlistPlayer'
import { cn } from '@/shared/lib/utils'

export const PlaylistTrackList = () => {
  const playlistId = usePlaylistStore((state) => state.playlistId)
  const currentTrackId = usePlaylistStore((state) => state.currentTrackId)
  const uploads = useAudioStore((state) => state.uploads)
  const { tracks } = findActivePlaylist(playlistId, uploads)

  if (tracks.length === 0) {
    return <p className="text-muted-foreground py-6 text-center text-sm">Пока пусто. Загрузите свои треки.</p>
  }

  return (
    <ol className="flex flex-col gap-1">
      {tracks.map((track) => {
        const isCurrent = track.id === currentTrackId

        return (
          <li key={track.id}>
            <button
              type="button"
              aria-current={isCurrent}
              className={cn('hover:bg-muted flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm', isCurrent && 'bg-accent')}
              onClick={() => void playTrack(track.id)}
            >
              {isCurrent ? <Volume2 className="text-primary size-4 shrink-0" /> : <Music className="text-muted-foreground size-4 shrink-0" />}
              <span className="truncate">{track.title}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
