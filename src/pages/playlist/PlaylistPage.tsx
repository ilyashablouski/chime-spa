import { UploadButton } from '@/features/audio/components/UploadButton'
import { uploadAudioFile } from '@/features/audio/utils/uploadAudioFile'
import { PlaylistPicker } from '@/features/playlist/components/PlaylistPicker'
import { PlaylistPlayerBar } from '@/features/playlist/components/PlaylistPlayerBar'
import { PlaylistTrackList } from '@/features/playlist/components/PlaylistTrackList'
import { CUSTOM_PLAYLIST_ID } from '@/features/playlist/consts/PLAYLIST_CATALOG'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'

export const PlaylistPage = () => {
  const setPlaylistId = usePlaylistStore((state) => state.setPlaylistId)

  const handleUpload = async (file: File) => {
    const uploadedId = await uploadAudioFile(file, 'track')
    if (uploadedId) setPlaylistId(CUSTOM_PLAYLIST_ID)
  }

  return (
    <>
      <PlaylistPicker />
      <PlaylistPlayerBar />
      <PlaylistTrackList />
      <div>
        <UploadButton label="Загрузить свой трек" onSelect={(file) => void handleUpload(file)} />
      </div>
    </>
  )
}
