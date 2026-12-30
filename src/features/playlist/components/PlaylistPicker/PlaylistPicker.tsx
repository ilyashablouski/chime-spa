import { useAudioStore } from '@/features/audio/store/audioStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { buildPlaylists, findActivePlaylist } from '@/features/playlist/utils/playlistPlayer'
import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'

export const PlaylistPicker = () => {
  const playlistId = usePlaylistStore((state) => state.playlistId)
  const setPlaylistId = usePlaylistStore((state) => state.setPlaylistId)
  const uploads = useAudioStore((state) => state.uploads)

  return (
    <Tabs value={findActivePlaylist(playlistId, uploads).id} onValueChange={setPlaylistId}>
      <TabsList className="h-auto! w-full flex-wrap">
        {buildPlaylists(uploads).map((playlist) => (
          <TabsTrigger key={playlist.id} value={playlist.id} className="h-8">
            {playlist.title}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
