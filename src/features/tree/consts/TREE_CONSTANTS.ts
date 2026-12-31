export const TREE_IMAGE_WIDTH = 1024
export const TREE_IMAGE_HEIGHT = 1536

export const ORNAMENT_PHOTO_MAX_SIZE = 192
export const ORNAMENT_SOURCE_MAX_SIZE = 1024
export const ORNAMENT_PHOTO_QUALITY = 0.82
export const ORNAMENT_CROP_VIEW_SIZE = 220
export const ORNAMENT_CROP_MIN_ZOOM = 1
export const ORNAMENT_CROP_MAX_ZOOM = 3
export const MAX_TREE_ORNAMENTS = 24

export const DEFAULT_BOW_COLOR = '#c41e3a'
export const DEFAULT_OUTLINE_COLOR = '#d4af37'

export const ORNAMENT_COLOR_PRESETS = ['#c41e3a', '#d4af37', '#1f7a4d', '#2b4c9b', '#f4f0e6', '#ffffff'] as const

export const ORNAMENT_COLOR_FIELDS = [
  { key: 'bowColor', label: 'Цвет бантика' },
  { key: 'outlineColor', label: 'Цвет обводки' },
] as const
