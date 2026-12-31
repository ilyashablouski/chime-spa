export const STORAGE_KEYS = {
  CHIMES: 'kuranty:v1:chimes',
  COUNTDOWN: 'kuranty:v1:countdown',
  PLAYLIST: 'kuranty:v1:playlist',
  AUDIO: 'kuranty:v1:audio',
  TREE: 'kuranty:v1:tree',
} as const

export const INDEXED_DB = {
  // A new name avoids clashing with the incompatible schema of the earlier "kuranty-audio" database
  name: 'kuranty-uploads',
  version: 1,
  store: 'files',
} as const
