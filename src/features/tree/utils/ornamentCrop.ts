import {
  ORNAMENT_CROP_VIEW_SIZE,
  ORNAMENT_PHOTO_MAX_SIZE,
  ORNAMENT_PHOTO_QUALITY,
} from '@/features/tree/consts/TREE_CONSTANTS'

export type OrnamentCropTransform = {
  zoom: number
  panX: number
  panY: number
}

const loadImage = (sourceSrc: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('image'))
    image.src = sourceSrc
  })

export const getOrnamentCoverScale = (imageWidth: number, imageHeight: number, viewSize = ORNAMENT_CROP_VIEW_SIZE) =>
  viewSize / Math.min(imageWidth, imageHeight)

export const clampOrnamentCropPan = (
  panX: number,
  panY: number,
  imageWidth: number,
  imageHeight: number,
  zoom: number,
  viewSize = ORNAMENT_CROP_VIEW_SIZE,
) => {
  const scale = getOrnamentCoverScale(imageWidth, imageHeight, viewSize) * zoom
  const maxPanX = Math.max(0, (imageWidth * scale - viewSize) / 2)
  const maxPanY = Math.max(0, (imageHeight * scale - viewSize) / 2)

  return {
    panX: Math.min(maxPanX, Math.max(-maxPanX, panX)),
    panY: Math.min(maxPanY, Math.max(-maxPanY, panY)),
  }
}

export const cropOrnamentPhoto = async (sourceSrc: string, crop: OrnamentCropTransform) => {
  const image = await loadImage(sourceSrc)
  const viewSize = ORNAMENT_CROP_VIEW_SIZE
  const scale = getOrnamentCoverScale(image.width, image.height, viewSize) * crop.zoom
  const drawWidth = image.width * scale
  const drawHeight = image.height * scale
  const left = (viewSize - drawWidth) / 2 + crop.panX
  const top = (viewSize - drawHeight) / 2 + crop.panY
  const sourceSize = viewSize / scale
  const sourceX = (0 - left) / scale
  const sourceY = (0 - top) / scale
  const canvas = document.createElement('canvas')
  canvas.width = ORNAMENT_PHOTO_MAX_SIZE
  canvas.height = ORNAMENT_PHOTO_MAX_SIZE

  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas')

  context.drawImage(image, sourceX, sourceY, sourceSize, sourceSize, 0, 0, ORNAMENT_PHOTO_MAX_SIZE, ORNAMENT_PHOTO_MAX_SIZE)
  return canvas.toDataURL('image/jpeg', ORNAMENT_PHOTO_QUALITY)
}
