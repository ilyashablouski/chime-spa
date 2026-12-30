import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { getTower, isTowerId, type TowerId } from '@/features/chimes/consts/CHIMES_CATALOG'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

export type ChimeMode = 'last-seconds' | 'first-seconds'

type ChimeState = {
  towerId: TowerId
  chimeId: string
  chimeMode: ChimeMode
  showSecondHand: boolean
  selectTower: (towerId: TowerId) => void
  setChimeId: (chimeId: string) => void
  setChimeMode: (chimeMode: ChimeMode) => void
  setShowSecondHand: (showSecondHand: boolean) => void
  resetChimes: () => void
}

type PersistedChimes = {
  towerId?: string
  chimeId?: string
  chimeMode?: ChimeMode
  showSecondHand?: boolean
}

const DEFAULTS = {
  towerId: 'spasskaya' as TowerId,
  chimeId: 'chime-spasskaya',
  chimeMode: 'first-seconds' as ChimeMode,
  showSecondHand: false,
}

const migrateChimes = (persisted: unknown): PersistedChimes => {
  const state = (persisted ?? {}) as PersistedChimes
  const towerId = state.towerId === 'bells' ? 'minsk' : state.towerId
  const chimeId = state.chimeId === 'chime-bells' ? 'chime-minsk' : state.chimeId

  return {
    towerId: towerId && isTowerId(towerId) ? towerId : DEFAULTS.towerId,
    chimeId: chimeId ?? DEFAULTS.chimeId,
    chimeMode: state.chimeMode ?? DEFAULTS.chimeMode,
    showSecondHand: state.showSecondHand ?? false,
  }
}

export const useChimeStore = create<ChimeState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      selectTower: (towerId) => set({ towerId, chimeId: getTower(towerId).chimeId }),
      setChimeId: (chimeId) => set({ chimeId }),
      setChimeMode: (chimeMode) => set({ chimeMode }),
      setShowSecondHand: (showSecondHand) => set({ showSecondHand }),
      resetChimes: () => set(DEFAULTS),
    }),
    {
      name: STORAGE_KEYS.CHIMES,
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: migrateChimes,
    },
  ),
)
