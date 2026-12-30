import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

type PlaylistState = {
  playlistId: string
  currentTrackId: string | null
  isPlaying: boolean
  setPlaylistId: (playlistId: string) => void
  setPlayback: (playback: { currentTrackId?: string | null; isPlaying: boolean }) => void
  resetPlaylist: () => void
}

const DEFAULT_PLAYLIST_ID = 'new-year'

export const usePlaylistStore = create<PlaylistState>()(
  persist(
    (set) => ({
      playlistId: DEFAULT_PLAYLIST_ID,
      currentTrackId: null,
      isPlaying: false,
      setPlaylistId: (playlistId) => set({ playlistId }),
      setPlayback: (playback) => set(playback),
      resetPlaylist: () => set({ playlistId: DEFAULT_PLAYLIST_ID, currentTrackId: null, isPlaying: false }),
    }),
    {
      name: STORAGE_KEYS.PLAYLIST,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ playlistId: state.playlistId }),
    },
  ),
)
