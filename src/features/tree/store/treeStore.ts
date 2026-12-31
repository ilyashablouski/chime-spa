import { toast } from 'sonner'
import { create } from 'zustand'
import { getTreeDataReq, isTreeConflictError, putTreeDataReq } from '@/features/tree/api'
import {
  clampOrnamentSize,
  DEFAULT_ORNAMENT_SIZE,
  MAX_TREE_ORNAMENTS,
} from '@/features/tree/consts/TREE_CONSTANTS'
import type { TreeDocument, TreeOrnamentItem } from '@/features/tree/types/tree.types'
import {
  clearLegacyTreeOrnaments,
  readLegacyTreeOrnaments,
} from '@/features/tree/utils/readLegacyTreeOrnaments'

type TreeOrnamentCreate = Pick<TreeOrnamentItem, 'photoSrc' | 'size'>

type TreeState = {
  ornaments: TreeOrnamentItem[]
  revision: number
  isHydrated: boolean
  addOrnament: (ornament: TreeOrnamentCreate) => string | null
  hangOrnament: (ornamentId: string, posX: number, posY: number) => boolean
  moveOrnament: (ornamentId: string, posX: number, posY: number) => void
  unhangOrnament: (ornamentId: string) => void
  updateOrnamentSize: (ornamentId: string, size: number) => void
  deleteOrnament: (ornamentId: string) => void
  loadSharedTree: () => Promise<void>
  refreshSharedTree: () => Promise<void>
}

const TREE_SAVE_DELAY_MS = 250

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

const normalizeDocument = (document: TreeDocument): TreeDocument => ({
  revision: document.revision,
  ornaments: document.ornaments
    .map(normalizeOrnament)
    .filter((item): item is TreeOrnamentItem => item !== null)
    .slice(0, MAX_TREE_ORNAMENTS),
})

const countHungOrnaments = (ornaments: TreeOrnamentItem[]) =>
  ornaments.filter((ornament) => ornament.hung).length

let saveTimer: ReturnType<typeof setTimeout> | null = null
let saveQueue = Promise.resolve()
let pendingSave = false

const applyDocument = (document: TreeDocument) => {
  const nextDocument = normalizeDocument(document)
  useTreeStore.setState({
    ornaments: nextDocument.ornaments,
    revision: nextDocument.revision,
    isHydrated: true,
  })
}

const flushTreeSave = async () => {
  const { ornaments, revision, isHydrated } = useTreeStore.getState()
  if (!isHydrated) return

  pendingSave = false

  try {
    const saved = await putTreeDataReq({ revision, ornaments })
    const latestOrnaments = useTreeStore.getState().ornaments
    if (latestOrnaments === ornaments) {
      applyDocument(saved)
      return
    }

    useTreeStore.setState({ revision: saved.revision })
    scheduleTreeSave()
  } catch (error) {
    if (isTreeConflictError(error)) {
      applyDocument(error.document)
      toast.error('Ёлку только что изменили с другого устройства')
      return
    }
    toast.error('Не удалось сохранить общую ёлку')
  }
}

const scheduleTreeSave = () => {
  pendingSave = true
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = null
    saveQueue = saveQueue.then(flushTreeSave, flushTreeSave)
  }, TREE_SAVE_DELAY_MS)
}

export const hasPendingTreeSave = () => pendingSave || saveTimer !== null

export const useTreeStore = create<TreeState>()((set, get) => ({
  ornaments: [],
  revision: 0,
  isHydrated: false,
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
    scheduleTreeSave()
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
    scheduleTreeSave()
    return true
  },
  moveOrnament: (ornamentId, posX, posY) => {
    set({
      ornaments: get().ornaments.map((ornament) =>
        ornament.id === ornamentId ? { ...ornament, posX, posY } : ornament,
      ),
    })
    scheduleTreeSave()
  },
  unhangOrnament: (ornamentId) => {
    set({
      ornaments: get().ornaments.map((ornament) =>
        ornament.id === ornamentId ? { ...ornament, hung: false } : ornament,
      ),
    })
    scheduleTreeSave()
  },
  updateOrnamentSize: (ornamentId, size) => {
    set({
      ornaments: get().ornaments.map((ornament) =>
        ornament.id === ornamentId ? { ...ornament, size: clampOrnamentSize(size) } : ornament,
      ),
    })
    scheduleTreeSave()
  },
  deleteOrnament: (ornamentId) => {
    set({ ornaments: get().ornaments.filter((ornament) => ornament.id !== ornamentId) })
    scheduleTreeSave()
  },
  loadSharedTree: async () => {
    try {
      const document = normalizeDocument(await getTreeDataReq())
      if (document.ornaments.length === 0) {
        const legacyOrnaments = readLegacyTreeOrnaments()
        if (legacyOrnaments.length > 0) {
          const saved = await putTreeDataReq({
            revision: document.revision,
            ornaments: legacyOrnaments,
          })
          applyDocument(saved)
          clearLegacyTreeOrnaments()
          return
        }
      }

      applyDocument(document)
      clearLegacyTreeOrnaments()
    } catch {
      set({ isHydrated: true })
      toast.error('Не удалось загрузить общую ёлку')
    }
  },
  refreshSharedTree: async () => {
    if (!get().isHydrated || hasPendingTreeSave()) return

    try {
      const document = normalizeDocument(await getTreeDataReq())
      if (document.revision === get().revision) return
      applyDocument(document)
    } catch {
      // Keep the current tree if a background refresh fails
    }
  },
}))
