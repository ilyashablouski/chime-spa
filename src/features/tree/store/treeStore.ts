import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  clampOrnamentSize,
  DEFAULT_ORNAMENT_SIZE,
  MAX_TREE_ORNAMENTS,
} from '@/features/tree/consts/TREE_CONSTANTS'
import type { TreeOrnamentItem } from '@/features/tree/types/tree.types'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

type TreeOrnamentCreate = Pick<TreeOrnamentItem, 'photoSrc' | 'size'>

type TreeState = {
  ornaments: TreeOrnamentItem[]
  addOrnament: (ornament: TreeOrnamentCreate) => string | null
  hangOrnament: (ornamentId: string, posX: number, posY: number) => boolean
  moveOrnament: (ornamentId: string, posX: number, posY: number) => void
  unhangOrnament: (ornamentId: string) => void
  updateOrnamentSize: (ornamentId: string, size: number) => void
  deleteOrnament: (ornamentId: string) => void
}

type PersistedTree = {
  ornaments?: unknown[]
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object'

const normalizeOrnament = (value: unknown): TreeOrnamentItem | null => {
  if (!isRecord(value)) return null
  if (
    typeof value.id !== 'string' ||
    typeof value.photoSrc !== 'string' ||
    typeof value.posX !== 'number' ||
    typeof value.posY !== 'number'
  ) {
    return null
  }

  return {
    id: value.id,
    photoSrc: value.photoSrc,
    size: typeof value.size === 'number' ? clampOrnamentSize(value.size) : DEFAULT_ORNAMENT_SIZE,
    hung: typeof value.hung === 'boolean' ? value.hung : true,
    posX: value.posX,
    posY: value.posY,
  }
}

const migrateTree = (persisted: unknown): { ornaments: TreeOrnamentItem[] } => {
  const state = (persisted ?? {}) as PersistedTree
  const ornaments = Array.isArray(state.ornaments)
    ? state.ornaments.map(normalizeOrnament).filter((item): item is TreeOrnamentItem => item !== null)
    : []

  return { ornaments: ornaments.slice(0, MAX_TREE_ORNAMENTS) }
}

const countHungOrnaments = (ornaments: TreeOrnamentItem[]) =>
  ornaments.filter((ornament) => ornament.hung).length

export const useTreeStore = create<TreeState>()(
  persist(
    (set, get) => ({
      ornaments: [],
      addOrnament: (ornament) => {
        if (get().ornaments.length >= MAX_TREE_ORNAMENTS) return null
        const ornamentId = crypto.randomUUID()
        set({
          ornaments: [
            ...get().ornaments,
            {
              ...ornament,
              id: ornamentId,
              size: clampOrnamentSize(ornament.size),
              hung: false,
              posX: 0,
              posY: 0,
            },
          ],
        })
        return ornamentId
      },
      hangOrnament: (ornamentId, posX, posY) => {
        const ornaments = get().ornaments
        const target = ornaments.find((ornament) => ornament.id === ornamentId)
        if (!target || target.hung) return false
        if (countHungOrnaments(ornaments) >= MAX_TREE_ORNAMENTS) return false
        set({
          ornaments: ornaments.map((ornament) =>
            ornament.id === ornamentId ? { ...ornament, hung: true, posX, posY } : ornament,
          ),
        })
        return true
      },
      moveOrnament: (ornamentId, posX, posY) =>
        set({
          ornaments: get().ornaments.map((ornament) =>
            ornament.id === ornamentId ? { ...ornament, posX, posY } : ornament,
          ),
        }),
      unhangOrnament: (ornamentId) =>
        set({
          ornaments: get().ornaments.map((ornament) =>
            ornament.id === ornamentId ? { ...ornament, hung: false } : ornament,
          ),
        }),
      updateOrnamentSize: (ornamentId, size) =>
        set({
          ornaments: get().ornaments.map((ornament) =>
            ornament.id === ornamentId ? { ...ornament, size: clampOrnamentSize(size) } : ornament,
          ),
        }),
      deleteOrnament: (ornamentId) =>
        set({ ornaments: get().ornaments.filter((ornament) => ornament.id !== ornamentId) }),
    }),
    {
      name: STORAGE_KEYS.TREE,
      storage: createJSONStorage(() => localStorage),
      version: 3,
      migrate: migrateTree,
    },
  ),
)
