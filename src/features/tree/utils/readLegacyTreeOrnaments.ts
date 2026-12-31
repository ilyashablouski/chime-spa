import { MAX_TREE_ORNAMENTS } from '@/features/tree/consts/TREE_CONSTANTS'
import type { TreeOrnamentItem } from '@/features/tree/types/tree.types'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'

type LegacyTreeStorage = {
  state?: {
    ornaments?: unknown[]
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object'

const normalizeLegacyOrnament = (value: unknown): TreeOrnamentItem | null => {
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
    size: typeof value.size === 'number' ? value.size : 72,
    hung: typeof value.hung === 'boolean' ? value.hung : true,
    posX: value.posX,
    posY: value.posY,
  }
}

export const readLegacyTreeOrnaments = (): TreeOrnamentItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TREE)
    if (!raw) return []
    const parsed = JSON.parse(raw) as LegacyTreeStorage
    const ornaments = Array.isArray(parsed.state?.ornaments)
      ? parsed.state.ornaments
          .map(normalizeLegacyOrnament)
          .filter((item): item is TreeOrnamentItem => item !== null)
      : []
    return ornaments.slice(0, MAX_TREE_ORNAMENTS)
  } catch {
    return []
  }
}

export const clearLegacyTreeOrnaments = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.TREE)
  } catch {
    // Ignore storage access errors in private mode
  }
}
