import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { getTower, type TowerId } from '@/features/chimes/consts/CHIMES_CATALOG'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

export type ChimeMode = 'last-seconds' | 'first-seconds'

type ChimeState = {
  towerId: TowerId
  chimeId: string
  chimeMode: ChimeMode
  selectTower: (towerId: TowerId) => void
  setChimeId: (chimeId: string) => void
  setChimeMode: (chimeMode: ChimeMode) => void
  resetChimes: () => void
}

const DEFAULTS = {
  towerId: 'spasskaya' as TowerId,
  chimeId: 'chime-spasskaya',
  chimeMode: 'first-seconds' as ChimeMode,
}

export const useChimeStore = create<ChimeState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      selectTower: (towerId) => set({ towerId, chimeId: getTower(towerId).chimeId }),
      setChimeId: (chimeId) => set({ chimeId }),
      setChimeMode: (chimeMode) => set({ chimeMode }),
      resetChimes: () => set(DEFAULTS),
    }),
    { name: STORAGE_KEYS.CHIMES, storage: createJSONStorage(() => localStorage) },
  ),
)
