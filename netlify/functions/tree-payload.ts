export const MAX_TREE_ORNAMENTS = 24
export const ORNAMENT_SIZE_MIN = 48
export const ORNAMENT_SIZE_MAX = 120
export const DEFAULT_ORNAMENT_SIZE = 72
export const MAX_TREE_BODY_BYTES = 4_000_000
export const MAX_ORNAMENT_PHOTO_CHARS = 80_000

export type SharedTreeOrnament = {
  id: string
  photoSrc: string
  size: number
  hung: boolean
  posX: number
  posY: number
}

export type SharedTreeDocument = {
  revision: number
  ornaments: SharedTreeOrnament[]
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object'

const clampOrnamentSize = (size: number) =>
  Math.min(ORNAMENT_SIZE_MAX, Math.max(ORNAMENT_SIZE_MIN, size))

const clampPercent = (value: number) => Math.min(100, Math.max(0, value))

export const createEmptyTreeDocument = (): SharedTreeDocument => ({
  revision: 0,
  ornaments: [],
})

export const normalizeSharedOrnament = (value: unknown): SharedTreeOrnament | null => {
  if (!isRecord(value)) return null
  if (
    typeof value.id !== 'string' ||
    typeof value.photoSrc !== 'string' ||
    typeof value.posX !== 'number' ||
    typeof value.posY !== 'number'
  ) {
    return null
  }

  if (!value.photoSrc.startsWith('data:image/jpeg;base64,')) return null
  if (value.photoSrc.length > MAX_ORNAMENT_PHOTO_CHARS) return null

  return {
    id: value.id,
    photoSrc: value.photoSrc,
    size: typeof value.size === 'number' ? clampOrnamentSize(value.size) : DEFAULT_ORNAMENT_SIZE,
    hung: typeof value.hung === 'boolean' ? value.hung : true,
    posX: clampPercent(value.posX),
    posY: clampPercent(value.posY),
  }
}

export const normalizeSharedTreeDocument = (value: unknown): SharedTreeDocument => {
  if (!isRecord(value)) return createEmptyTreeDocument()

  const ornaments = Array.isArray(value.ornaments)
    ? value.ornaments
        .map(normalizeSharedOrnament)
        .filter((item): item is SharedTreeOrnament => item !== null)
        .slice(0, MAX_TREE_ORNAMENTS)
    : []

  return {
    revision: typeof value.revision === 'number' && value.revision >= 0 ? Math.floor(value.revision) : 0,
    ornaments,
  }
}

export const parseTreeWriteBody = (value: unknown): { revision: number; ornaments: SharedTreeOrnament[] } | null => {
  if (!isRecord(value) || typeof value.revision !== 'number' || !Array.isArray(value.ornaments)) {
    return null
  }

  if (value.ornaments.length > MAX_TREE_ORNAMENTS) return null

  const ornaments = value.ornaments.map(normalizeSharedOrnament)
  if (ornaments.some((item) => item === null)) return null

  return {
    revision: Math.floor(value.revision),
    ornaments: ornaments as SharedTreeOrnament[],
  }
}
