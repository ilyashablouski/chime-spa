import { Upload } from 'lucide-react'
import { useRef, type ChangeEvent, type PointerEvent, type ReactNode } from 'react'
import { OrnamentCropper } from '@/features/tree/components/OrnamentCropper'
import { TreeOrnament } from '@/features/tree/components/TreeOrnament'
import {
  ORNAMENT_SIZE_MAX,
  ORNAMENT_SIZE_MIN,
  ORNAMENT_SIZE_STEP,
} from '@/features/tree/consts/TREE_CONSTANTS'
import type { TreeOrnamentDraft } from '@/features/tree/types/tree.types'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Label } from '@/shared/components/ui/label'
import { Slider } from '@/shared/components/ui/slider'

type OrnamentCropSession = {
  sourceSrc: string
  zoom: number
  panX: number
  panY: number
  onChange: (nextCrop: { zoom: number; panX: number; panY: number }) => void
  onConfirm: () => void
  onCancel: () => void
}

type OrnamentWorkshopProps = {
  draft: TreeOrnamentDraft
  cropSession: OrnamentCropSession | null
  selectedOrnamentId: string | null
  librarySlot: ReactNode
  onPhotoSelect: (file: File) => void
  onSizeChange: (size: number) => void
  onPreviewPointerDown: (event: PointerEvent<HTMLButtonElement>) => void
  onRemoveSelected: () => void
}

export const OrnamentWorkshop = ({
  draft,
  cropSession,
  selectedOrnamentId,
  librarySlot,
  onPhotoSelect,
  onSizeChange,
  onPreviewPointerDown,
  onRemoveSelected,
}: OrnamentWorkshopProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onPhotoSelect(file)
    event.target.value = ''
  }

  const handleSizeChange = ([nextSize]: number[]) => {
    onSizeChange(nextSize)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Шарик на ёлку</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button variant="outline" onClick={() => inputRef.current?.click()}>
          <Upload />
          Загрузить фото
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          aria-label="Загрузить фото для шарика"
          className="hidden"
          onChange={handleFileChange}
        />
        {cropSession ? (
          <OrnamentCropper
            sourceSrc={cropSession.sourceSrc}
            zoom={cropSession.zoom}
            panX={cropSession.panX}
            panY={cropSession.panY}
            onChange={cropSession.onChange}
            onConfirm={cropSession.onConfirm}
            onCancel={cropSession.onCancel}
          />
        ) : (
          <>
            {draft.photoSrc ? (
              <div className="flex flex-col items-center gap-2">
                <p className="text-muted-foreground text-center text-sm">
                  Перетащите шарик и при необходимости измените его размер
                </p>
                <button
                  type="button"
                  aria-label="Готовый шарик"
                  className="touch-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  onPointerDown={onPreviewPointerDown}
                >
                  <TreeOrnament photoSrc={draft.photoSrc} size={draft.size} />
                </button>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Сначала загрузите фото для шарика</p>
            )}
            {draft.photoSrc || selectedOrnamentId ? (
              <div className="flex flex-col gap-2">
                <Label htmlFor="ornament-size">Размер шарика</Label>
                <Slider
                  id="ornament-size"
                  aria-label="Размер шарика"
                  min={ORNAMENT_SIZE_MIN}
                  max={ORNAMENT_SIZE_MAX}
                  step={ORNAMENT_SIZE_STEP}
                  value={[draft.size]}
                  onValueChange={handleSizeChange}
                />
              </div>
            ) : null}
            {librarySlot}
            {selectedOrnamentId ? (
              <Button variant="secondary" onClick={onRemoveSelected}>
                Снять выбранный шарик
              </Button>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  )
}
