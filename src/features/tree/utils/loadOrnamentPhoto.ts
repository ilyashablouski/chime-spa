import { ORNAMENT_PHOTO_QUALITY, ORNAMENT_SOURCE_MAX_SIZE } from '@/features/tree/consts/TREE_CONSTANTS'

export const loadOrnamentPhoto = async (file: File) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('image')
  }

  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, ORNAMENT_SOURCE_MAX_SIZE / Math.max(bitmap.width, bitmap.height))
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('canvas')
  }

  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', ORNAMENT_PHOTO_QUALITY)
}
