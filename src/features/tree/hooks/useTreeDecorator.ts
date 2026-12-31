import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { toast } from 'sonner'
import {
  DEFAULT_BOW_COLOR,
  DEFAULT_OUTLINE_COLOR,
  MAX_TREE_ORNAMENTS,
  ORNAMENT_CROP_MIN_ZOOM,
} from '@/features/tree/consts/TREE_CONSTANTS'
import { useTreeStore } from '@/features/tree/store/treeStore'
import type { TreeOrnamentDraft } from '@/features/tree/types/tree.types'
import { loadOrnamentPhoto } from '@/features/tree/utils/loadOrnamentPhoto'
import { cropOrnamentPhoto } from '@/features/tree/utils/ornamentCrop'
import { getTreePercentPosition } from '@/features/tree/utils/treePosition'

type DragKind = 'library' | 'hung'

type DragState = {
  kind: DragKind
  ornamentId: string
  photoSrc: string
  bowColor: string
  outlineColor: string
  clientX: number
  clientY: number
  startX: number
  startY: number
  grabOffsetX: number
  grabOffsetY: number
  ornamentWidth: number
}

type CropState = {
  sourceSrc: string
  zoom: number
  panX: number
  panY: number
}

const DRAG_MOVE_THRESHOLD = 6

const EMPTY_DRAFT: TreeOrnamentDraft = {
  photoSrc: null,
  bowColor: DEFAULT_BOW_COLOR,
  outlineColor: DEFAULT_OUTLINE_COLOR,
}

const EMPTY_CROP: CropState | null = null

export const useTreeDecorator = () => {
  const treeRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)
  const addOrnament = useTreeStore((state) => state.addOrnament)
  const hangOrnament = useTreeStore((state) => state.hangOrnament)
  const moveOrnament = useTreeStore((state) => state.moveOrnament)
  const unhangOrnament = useTreeStore((state) => state.unhangOrnament)
  const updateOrnamentColors = useTreeStore((state) => state.updateOrnamentColors)
  const deleteOrnament = useTreeStore((state) => state.deleteOrnament)
  const ornaments = useTreeStore((state) => state.ornaments)
  const [draft, setDraft] = useState<TreeOrnamentDraft>(EMPTY_DRAFT)
  const [draftOrnamentId, setDraftOrnamentId] = useState<string | null>(null)
  const [cropState, setCropState] = useState<CropState | null>(EMPTY_CROP)
  const [dragState, setDragState] = useState<DragState | null>(null)
  const [selectedOrnamentId, setSelectedOrnamentId] = useState<string | null>(null)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)

  const latestOrnament = ornaments.find((ornament) => ornament.id === draftOrnamentId) ?? null
  const previewDraft: TreeOrnamentDraft = latestOrnament
    ? {
        photoSrc: latestOrnament.photoSrc,
        bowColor: latestOrnament.bowColor,
        outlineColor: latestOrnament.outlineColor,
      }
    : draft

  const updateDrag = (nextDrag: DragState | null) => {
    dragRef.current = nextDrag
    setDragState(nextDrag)
  }

  const handlePhotoSelect = async (file: File) => {
    try {
      const sourceSrc = await loadOrnamentPhoto(file)
      setCropState({ sourceSrc, zoom: ORNAMENT_CROP_MIN_ZOOM, panX: 0, panY: 0 })
    } catch {
      toast.error('Нужно изображение для шарика')
    }
  }

  const handleCropChange = (nextCrop: { zoom: number; panX: number; panY: number }) => {
    setCropState((current) => (current ? { ...current, ...nextCrop } : current))
  }

  const handleCropConfirm = async () => {
    if (!cropState) return

    try {
      const photoSrc = await cropOrnamentPhoto(cropState.sourceSrc, cropState)
      const ornamentId = addOrnament({
        photoSrc,
        bowColor: draft.bowColor,
        outlineColor: draft.outlineColor,
      })
      if (!ornamentId) {
        toast.error(`Можно создать не больше ${MAX_TREE_ORNAMENTS} шариков`)
        return
      }
      setDraft((current) => ({ ...current, photoSrc }))
      setDraftOrnamentId(ornamentId)
      setCropState(null)
    } catch {
      toast.error('Не удалось обрезать фото')
    }
  }

  const handleCropCancel = () => {
    setCropState(null)
  }

  const handleDraftColorChange = (key: 'bowColor' | 'outlineColor', color: string) => {
    setDraft((current) => ({ ...current, [key]: color }))
    if (!draftOrnamentId || !latestOrnament) return
    const nextBow = key === 'bowColor' ? color : latestOrnament.bowColor
    const nextOutline = key === 'outlineColor' ? color : latestOrnament.outlineColor
    updateOrnamentColors(draftOrnamentId, nextBow, nextOutline)
  }

  const startDrag = (
    event: PointerEvent<HTMLElement>,
    nextDrag: Omit<
      DragState,
      'clientX' | 'clientY' | 'startX' | 'startY' | 'grabOffsetX' | 'grabOffsetY' | 'ornamentWidth'
    >,
  ) => {
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Capture can fail for synthetic or already-released pointers
    }
    updateDrag({
      ...nextDrag,
      clientX: event.clientX,
      clientY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      grabOffsetX: event.clientX - bounds.left,
      grabOffsetY: event.clientY - bounds.top,
      ornamentWidth: bounds.width,
    })
  }

  const handleLibraryPointerDown = (ornamentId: string, event: PointerEvent<HTMLButtonElement>) => {
    const ornament = ornaments.find((item) => item.id === ornamentId)
    if (!ornament || ornament.hung) return
    startDrag(event, {
      kind: 'library',
      ornamentId,
      photoSrc: ornament.photoSrc,
      bowColor: ornament.bowColor,
      outlineColor: ornament.outlineColor,
    })
  }

  const handleDraftPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!draftOrnamentId) return
    handleLibraryPointerDown(draftOrnamentId, event)
  }

  const handleOrnamentPointerDown = (ornamentId: string, event: PointerEvent<HTMLButtonElement>) => {
    const ornament = ornaments.find((item) => item.id === ornamentId)
    if (!ornament || !ornament.hung) return
    setSelectedOrnamentId(ornamentId)
    startDrag(event, {
      kind: 'hung',
      ornamentId,
      photoSrc: ornament.photoSrc,
      bowColor: ornament.bowColor,
      outlineColor: ornament.outlineColor,
    })
  }

  const handleRemoveSelected = () => {
    if (!selectedOrnamentId) return
    unhangOrnament(selectedOrnamentId)
    setSelectedOrnamentId(null)
  }

  const handleDeleteRequest = (ornamentId: string) => {
    const ornament = ornaments.find((item) => item.id === ornamentId)
    if (!ornament || ornament.hung) return
    setPendingDeleteId(ornamentId)
  }

  const handleDeleteCancel = () => {
    setPendingDeleteId(null)
  }

  const handleDeleteConfirm = () => {
    if (!pendingDeleteId) return
    deleteOrnament(pendingDeleteId)
    if (draftOrnamentId === pendingDeleteId) {
      setDraftOrnamentId(null)
      setDraft((current) => ({ ...current, photoSrc: null }))
    }
    if (selectedOrnamentId === pendingDeleteId) setSelectedOrnamentId(null)
    setPendingDeleteId(null)
  }

  useEffect(() => {
    const handlePointerMove = (event: globalThis.PointerEvent) => {
      const current = dragRef.current
      if (!current) return
      const nextDrag = { ...current, clientX: event.clientX, clientY: event.clientY }
      dragRef.current = nextDrag
      setDragState(nextDrag)
    }

    const handlePointerUp = (event: globalThis.PointerEvent) => {
      const current = dragRef.current
      if (!current) return

      const moved = Math.hypot(event.clientX - current.startX, event.clientY - current.startY)
      const bounds = treeRef.current?.getBoundingClientRect()
      const hangX = event.clientX - current.grabOffsetX + current.ornamentWidth / 2
      const hangY = event.clientY - current.grabOffsetY
      const position =
        moved >= DRAG_MOVE_THRESHOLD && bounds ? getTreePercentPosition(hangX, hangY, bounds) : null

      if (position && current.kind === 'library') {
        const hung = hangOrnament(current.ornamentId, position.posX, position.posY)
        if (!hung) toast.error(`На ёлке уже ${MAX_TREE_ORNAMENTS} шариков`)
      }

      if (position && current.kind === 'hung') {
        moveOrnament(current.ornamentId, position.posX, position.posY)
      }

      dragRef.current = null
      setDragState(null)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [hangOrnament, moveOrnament])

  return {
    treeRef,
    draft: previewDraft,
    ornaments,
    cropState,
    dragState,
    selectedOrnamentId,
    pendingDeleteId,
    handlePhotoSelect,
    handleCropChange,
    handleCropConfirm,
    handleCropCancel,
    handleDraftColorChange,
    handleDraftPointerDown,
    handleLibraryPointerDown,
    handleOrnamentPointerDown,
    handleRemoveSelected,
    handleDeleteRequest,
    handleDeleteCancel,
    handleDeleteConfirm,
  }
}
