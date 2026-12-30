import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore, type UploadedAudio } from '@/features/audio/store/audioStore'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { CUSTOM_PLAYLIST_ID, PLAYLIST_CATALOG, type Playlist } from '@/features/playlist/consts/PLAYLIST_CATALOG'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'

export const buildPlaylists = (uploads: UploadedAudio[]): Playlist[] => [
  ...PLAYLIST_CATALOG,
  { id: CUSTOM_PLAYLIST_ID, title: 'Мои треки', tracks: uploads.filter((item) => item.kind === 'track') },
]

export const findActivePlaylist = (playlistId: string, uploads: UploadedAudio[]) =>
  buildPlaylists(uploads).find((playlist) => playlist.id === playlistId) ?? PLAYLIST_CATALOG[0]

const getActiveTracks = () =>
  findActivePlaylist(usePlaylistStore.getState().playlistId, useAudioStore.getState().uploads).tracks

// The chime must not be interrupted by manual playback
const isChiming = () => {
  if (useCountdownStore.getState().phase !== 'chiming') return false
  toast('Идёт бой курантов')
  return true
}

export const playTrack = async (trackId: string) => {
  if (isChiming()) return

  const { setPlayback } = usePlaylistStore.getState()
  setPlayback({ currentTrackId: trackId, isPlaying: true })

  try {
    await AudioEngine.play(trackId, {
      channel: 'music',
      volume: useAudioStore.getState().musicVolume,
      onEnded: () => void playNextTrack(),
    })
  } catch {
    setPlayback({ isPlaying: false })
    toast.error('Не удалось включить трек. Нажмите «Играть»')
  }
}

export const playNextTrack = async () => {
  const tracks = getActiveTracks()
  if (tracks.length === 0) return

  const { currentTrackId } = usePlaylistStore.getState()
  const index = tracks.findIndex((track) => track.id === currentTrackId)
  await playTrack(tracks[(index + 1) % tracks.length].id)
}

export const playPlaylistFromStart = async () => {
  const [firstTrack] = getActiveTracks()
  if (firstTrack) await playTrack(firstTrack.id)
}

export const togglePlayback = async () => {
  const { isPlaying, currentTrackId, setPlayback } = usePlaylistStore.getState()

  if (isPlaying) {
    AudioEngine.pause()
    setPlayback({ isPlaying: false })
    return
  }

  if (currentTrackId && !isChiming()) {
    const resumed = await AudioEngine.resume(currentTrackId).catch(() => false)
    if (resumed) {
      setPlayback({ isPlaying: true })
      return
    }
    await playTrack(currentTrackId)
    return
  }

  await playPlaylistFromStart()
}
