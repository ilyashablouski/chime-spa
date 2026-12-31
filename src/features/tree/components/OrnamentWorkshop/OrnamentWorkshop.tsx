import { Upload } from 'lucide-react'
import { useRef, type ChangeEvent, type PointerEvent, type ReactNode } from 'react'
import { OrnamentCropper } from '@/features/tree/components/OrnamentCropper'
import { TreeOrnament } from '@/features/tree/components/TreeOrnament'
import { ORNAMENT_COLOR_FIELDS, ORNAMENT_COLOR_PRESETS } from '@/features/tree/consts/TREE_CONSTANTS'
import type { TreeOrnamentDraft } from '@/features/tree/types/tree.types'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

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
  onColorChange: (key: 'bowColor' | 'outlineColor', color: string) => void
  onPreviewPointerDown: (event: PointerEvent<HTMLButtonElement>) => void
  onRemoveSelected: () => void
}

export const OrnamentWorkshop = ({
  draft,
  cropSession,
  selectedOrnamentId,
  librarySlot,
  onPhotoSelect,
  onColorChange,
  onPreviewPointerDown,
  onRemoveSelected,
}: OrnamentWorkshopProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onPhotoSelect(file)
    event.target.value = ''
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
            {ORNAMENT_COLOR_FIELDS.map(({ key, label }) => (
              <div key={key} className="flex flex-col gap-2">
                <Label htmlFor={key}>{label}</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id={key}
                    type="color"
                    value={draft[key]}
                    className="h-8 w-12 cursor-pointer p-1"
                    onChange={(event) => onColorChange(key, event.target.value)}
                  />
                  <div className="flex flex-wrap gap-1">
                    {ORNAMENT_COLOR_PRESETS.map((color) => (
                      <button
                        key={`${key}-${color}`}
                        type="button"
                        aria-label={`${label}: ${color}`}
                        className="size-6 rounded-full border border-white/30"
                        style={{ backgroundColor: color }}
                        onClick={() => onColorChange(key, color)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {draft.photoSrc ? (
              <div className="flex flex-col items-center gap-2">
                <p className="text-muted-foreground text-center text-sm">
                  Перетащите шарик на ёлку мышкой или пальцем
                </p>
                <button
                  type="button"
                  aria-label="Готовый шарик"
                  className="touch-none rounded-full focus-visible:ring-3 focus-visible:ring-ring/50"
                  onPointerDown={onPreviewPointerDown}
                >
                  <TreeOrnament
                    photoSrc={draft.photoSrc}
                    bowColor={draft.bowColor}
                    outlineColor={draft.outlineColor}
                  />
                </button>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Сначала загрузите фото для шарика</p>
            )}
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
