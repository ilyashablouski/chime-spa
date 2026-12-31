import { useRef, useState, type PointerEvent, type WheelEvent } from 'react'
import {
  ORNAMENT_CROP_MAX_ZOOM,
  ORNAMENT_CROP_MIN_ZOOM,
  ORNAMENT_CROP_VIEW_SIZE,
} from '@/features/tree/consts/TREE_CONSTANTS'
import { clampOrnamentCropPan, getOrnamentCoverScale } from '@/features/tree/utils/ornamentCrop'
import { Button } from '@/shared/components/ui/button'
import { Label } from '@/shared/components/ui/label'
import { Slider } from '@/shared/components/ui/slider'

type OrnamentCropperProps = {
  sourceSrc: string
  zoom: number
  panX: number
  panY: number
  onChange: (nextCrop: { zoom: number; panX: number; panY: number }) => void
  onConfirm: () => void
  onCancel: () => void
}

export const OrnamentCropper = ({
  sourceSrc,
  zoom,
  panX,
  panY,
  onChange,
  onConfirm,
  onCancel,
}: OrnamentCropperProps) => {
  const imageRef = useRef<HTMLImageElement>(null)
  const panStartRef = useRef<{ pointerX: number; pointerY: number; panX: number; panY: number } | null>(null)
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 })

  const updateCrop = (nextZoom: number, nextPanX: number, nextPanY: number) => {
    if (!imageSize.width || !imageSize.height) {
      onChange({ zoom: nextZoom, panX: nextPanX, panY: nextPanY })
      return
    }

    const clamped = clampOrnamentCropPan(nextPanX, nextPanY, imageSize.width, imageSize.height, nextZoom)
    onChange({ zoom: nextZoom, ...clamped })
  }

  const handleImageLoad = () => {
    const image = imageRef.current
    if (!image) return
    setImageSize({ width: image.naturalWidth, height: image.naturalHeight })
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    panStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      panX,
      panY,
    }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Capture can fail for synthetic or already-released pointers
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const panStart = panStartRef.current
    if (!panStart) return
    updateCrop(zoom, panStart.panX + event.clientX - panStart.pointerX, panStart.panY + event.clientY - panStart.pointerY)
  }

  const handlePointerUp = () => {
    panStartRef.current = null
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    const nextZoom = Math.min(
      ORNAMENT_CROP_MAX_ZOOM,
      Math.max(ORNAMENT_CROP_MIN_ZOOM, zoom + (event.deltaY < 0 ? 0.08 : -0.08)),
    )
    updateCrop(nextZoom, panX, panY)
  }

  const handleZoomChange = ([nextZoom]: number[]) => {
    updateCrop(nextZoom, panX, panY)
  }

  const scale =
    imageSize.width && imageSize.height
      ? getOrnamentCoverScale(imageSize.width, imageSize.height) * zoom
      : 1

  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-sm">Приблизьте фото, сдвиньте его и подтвердите обрезку</p>
      <div
        className="relative mx-auto touch-none overflow-hidden rounded-full bg-black/40"
        style={{ width: ORNAMENT_CROP_VIEW_SIZE, height: ORNAMENT_CROP_VIEW_SIZE }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        <img
          ref={imageRef}
          src={sourceSrc}
          alt=""
          width={imageSize.width || ORNAMENT_CROP_VIEW_SIZE}
          height={imageSize.height || ORNAMENT_CROP_VIEW_SIZE}
          draggable={false}
          onLoad={handleImageLoad}
          className="absolute top-1/2 left-1/2 max-w-none"
          style={{
            width: imageSize.width ? imageSize.width * scale : '100%',
            height: imageSize.height ? imageSize.height * scale : '100%',
            transform: `translate(calc(-50% + ${panX}px), calc(-50% + ${panY}px))`,
          }}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="ornament-zoom">Приближение</Label>
        <Slider
          id="ornament-zoom"
          aria-label="Приближение фото в шарике"
          min={ORNAMENT_CROP_MIN_ZOOM}
          max={ORNAMENT_CROP_MAX_ZOOM}
          step={0.05}
          value={[zoom]}
          onValueChange={handleZoomChange}
        />
      </div>
      <div className="flex gap-2">
        <Button className="flex-1" onClick={onConfirm}>
          Подтвердить обрезку
        </Button>
        <Button variant="outline" onClick={onCancel}>
          Отмена
        </Button>
      </div>
    </div>
  )
}
