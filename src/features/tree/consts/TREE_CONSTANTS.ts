export const TREE_IMAGE_WIDTH = 1024
export const TREE_IMAGE_HEIGHT = 1536

export const BALL_IMAGE_WIDTH = 500
export const BALL_IMAGE_HEIGHT = 586
export const BALL_PHOTO_LEFT_PERCENT = 11.8
export const BALL_PHOTO_TOP_PERCENT = 29.01
export const BALL_PHOTO_WIDTH_PERCENT = 78.4

export const ORNAMENT_PHOTO_MAX_SIZE = 192
export const ORNAMENT_SOURCE_MAX_SIZE = 1024
export const ORNAMENT_PHOTO_QUALITY = 0.82
export const ORNAMENT_CROP_VIEW_SIZE = 220
export const ORNAMENT_CROP_MIN_ZOOM = 1
export const ORNAMENT_CROP_MAX_ZOOM = 3
export const MAX_TREE_ORNAMENTS = 24

export const ORNAMENT_SIZE_MIN = 48
export const ORNAMENT_SIZE_MAX = 120
export const ORNAMENT_SIZE_STEP = 2
export const DEFAULT_ORNAMENT_SIZE = 72
export const LIBRARY_ORNAMENT_SIZE = 56

export const clampOrnamentSize = (size: number) =>
  Math.min(ORNAMENT_SIZE_MAX, Math.max(ORNAMENT_SIZE_MIN, size))
