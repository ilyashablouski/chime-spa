import { TOWER_ASSETS, type TowerAssets, type TowerId } from '@/features/chimes/consts/CHIME_ASSETS'

export type { TowerId }

export type Tower = TowerAssets & {
  id: TowerId
  title: string
  subtitle: string
  description: string
  chimeId: string
}

export const TOWER_CATALOG: Tower[] = [
  {
    id: 'spasskaya',
    title: 'Спасская башня',
    subtitle: 'Московского Кремля',
    description: 'Главный новогодний бой страны: перезвон и двенадцать ударов.',
    chimeId: 'chime-spasskaya',
    ...TOWER_ASSETS.spasskaya,
  },
  {
    id: 'bigben',
    title: 'Биг-Бен',
    subtitle: 'Вестминстерский дворец',
    description: 'Знаменитая вестминстерская мелодия и низкий колокол.',
    chimeId: 'chime-bigben',
    ...TOWER_ASSETS.bigben,
  },
  {
    id: 'classic',
    title: 'Классические куранты',
    subtitle: 'Городская ратуша',
    description: 'Ровные торжественные удары старинных городских часов.',
    chimeId: 'chime-classic',
    ...TOWER_ASSETS.classic,
  },
  {
    id: 'minsk',
    title: 'Куранты Минска',
    subtitle: 'Ворота Минска',
    description: 'Бой часов на башне у железнодорожного вокзала Минска.',
    chimeId: 'chime-minsk',
    ...TOWER_ASSETS.minsk,
  },
]

export const BUILTIN_CHIMES = TOWER_CATALOG.map((tower) => ({ id: tower.chimeId, title: `Бой: ${tower.title}` }))

export const isTowerId = (value: string): value is TowerId => value in TOWER_ASSETS

export const getTower = (towerId: string) => TOWER_CATALOG.find((tower) => tower.id === towerId) ?? TOWER_CATALOG[0]

export const getBuiltinChimeSrc = (chimeId: string) => TOWER_CATALOG.find((tower) => tower.chimeId === chimeId)?.chimeSrc
