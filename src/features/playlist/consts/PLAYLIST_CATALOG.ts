import abbaTrack from '@/assets/default-music/ABBA - Happy New Year (part).mp3'
import serduchkaTrack from '@/assets/default-music/Верка Сердючка - Новогодняя.mp3'
import steklovataTrack from '@/assets/default-music/Стекловата - Новый год.mp3'

export type Track = { id: string; title: string }

export type Playlist = { id: string; title: string; tracks: Track[] }

export const CUSTOM_PLAYLIST_ID = 'custom'
export const DEFAULT_PLAYLIST_ID = 'new-year'

const BUILTIN_TRACKS = [
  { id: 'track-abba', title: 'ABBA — Happy New Year', src: abbaTrack },
  { id: 'track-serduchka', title: 'Верка Сердючка — Новогодняя', src: serduchkaTrack },
  { id: 'track-steklovata', title: 'Стекловата — Новый год', src: steklovataTrack },
] as const

export const PLAYLIST_CATALOG: Playlist[] = [
  {
    id: DEFAULT_PLAYLIST_ID,
    title: 'Новогодний плейлист',
    tracks: BUILTIN_TRACKS.map(({ id, title }) => ({ id, title })),
  },
]

export const getBuiltinTrackSrc = (trackId: string) => BUILTIN_TRACKS.find((track) => track.id === trackId)?.src
