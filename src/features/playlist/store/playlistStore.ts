import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { CUSTOM_PLAYLIST_ID, DEFAULT_PLAYLIST_ID } from '@/features/playlist/consts/PLAYLIST_CATALOG'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

type PlaylistState = {
  playlistId: string
  currentTrackId: string | null
  isPlaying: boolean
  setPlaylistId: (playlistId: string) => void
  setPlayback: (playback: { currentTrackId?: string | null; isPlaying: boolean }) => void
  resetPlaylist: () => void
}

type PersistedPlaylist = {
  playlistId?: string
}

const migratePlaylist = (persisted: unknown): PersistedPlaylist => {
  const state = (persisted ?? {}) as PersistedPlaylist
  const playlistId =
    state.playlistId === CUSTOM_PLAYLIST_ID || state.playlistId === DEFAULT_PLAYLIST_ID
      ? state.playlistId
      : DEFAULT_PLAYLIST_ID

  return { playlistId }
}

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
      version: 1,
      migrate: migratePlaylist,
    },
  ),
)
