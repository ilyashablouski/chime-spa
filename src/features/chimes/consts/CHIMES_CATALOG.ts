export type TowerId = 'spasskaya' | 'bigben' | 'classic' | 'bells'

export type Tower = {
  id: TowerId
  title: string
  subtitle: string
  description: string
  chimeId: string
  palette: { body: string; trim: string; roof: string }
  // Put a real picture into public/towers/ and set its path here to replace the illustration
  imageSrc?: string
}

export const TOWER_CATALOG: Tower[] = [
  {
    id: 'spasskaya',
    title: 'Спасская башня',
    subtitle: 'Московского Кремля',
    description: 'Главный новогодний бой страны: перезвон и двенадцать ударов.',
    chimeId: 'chime-spasskaya',
    palette: { body: '#7c2d24', trim: '#e8c27a', roof: '#1f5c4a' },
  },
  {
    id: 'bigben',
    title: 'Биг-Бен',
    subtitle: 'Вестминстерский дворец',
    description: 'Знаменитая вестминстерская мелодия и низкий колокол.',
    chimeId: 'chime-bigben',
    palette: { body: '#8a6d3b', trim: '#f3dca0', roof: '#27364f' },
  },
  {
    id: 'classic',
    title: 'Классические куранты',
    subtitle: 'Городская ратуша',
    description: 'Ровные торжественные удары старинных городских часов.',
    chimeId: 'chime-classic',
    palette: { body: '#4a4e69', trim: '#e8c27a', roof: '#2b2d42' },
  },
  {
    id: 'bells',
    title: 'Колокольный звон',
    subtitle: 'Праздничная звонница',
    description: 'Быстрый и звонкий перелив колоколов.',
    chimeId: 'chime-bells',
    palette: { body: '#d9d4c7', trim: '#c99a3f', roof: '#3b4f8a' },
  },
]

export const BUILTIN_CHIMES = TOWER_CATALOG.map((tower) => ({ id: tower.chimeId, title: `Бой: ${tower.title}` }))

export const getTower = (towerId: TowerId) => TOWER_CATALOG.find((tower) => tower.id === towerId) ?? TOWER_CATALOG[0]
