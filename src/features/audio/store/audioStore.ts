import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

export type UploadKind = 'chime' | 'track'

export type UploadedAudio = {
  id: string
  title: string
  kind: UploadKind
}

type AudioState = {
  audioArmed: boolean
  chimeVolume: number
  musicVolume: number
  uploads: UploadedAudio[]
  setAudioArmed: (audioArmed: boolean) => void
  setChimeVolume: (chimeVolume: number) => void
  setMusicVolume: (musicVolume: number) => void
  addUpload: (upload: UploadedAudio) => void
  keepUploads: (ids: Set<string>) => void
  resetVolumes: () => void
}

const DEFAULT_VOLUMES = { chimeVolume: 0.85, musicVolume: 0.7 }

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      audioArmed: false,
      uploads: [],
      ...DEFAULT_VOLUMES,
      setAudioArmed: (audioArmed) => set({ audioArmed }),
      setChimeVolume: (chimeVolume) => set({ chimeVolume }),
      setMusicVolume: (musicVolume) => set({ musicVolume }),
      addUpload: (upload) => set((state) => ({ uploads: [...state.uploads, upload] })),
      keepUploads: (ids) => set((state) => ({ uploads: state.uploads.filter((item) => ids.has(item.id)) })),
      resetVolumes: () => set(DEFAULT_VOLUMES),
    }),
    { name: STORAGE_KEYS.AUDIO, storage: createJSONStorage(() => localStorage) },
  ),
)
