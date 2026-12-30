export type Track = { id: string; title: string }

export type Playlist = { id: string; title: string; tracks: Track[] }

const createTracks = (playlistId: string, titles: string[]): Track[] =>
  titles.map((title, index) => ({ id: `track-${playlistId}-${index + 1}`, title }))

export const CUSTOM_PLAYLIST_ID = 'custom'

export const PLAYLIST_CATALOG: Playlist[] = [
  {
    id: 'new-year',
    title: 'Новогодний плейлист',
    tracks: createTracks('new-year', [
      'Бой отгремел', 'Мандариновый вальс', 'Снежные огни', 'Бенгальская свеча',
      'Ёлка горит', 'Первое января', 'Конфетти', 'Загадай желание',
    ]),
  },
  {
    id: 'winter-night',
    title: 'Зимняя ночь',
    tracks: createTracks('winter-night', [
      'Тихий снег', 'Окна в инее', 'Лунная дорожка', 'Тёплый плед', 'Дальние колокольчики', 'До рассвета',
    ]),
  },
  {
    id: 'party',
    title: 'Праздничная вечеринка',
    tracks: createTracks('party', ['Хлопушки', 'Танцуем!', 'Серпантин', 'Игристое', 'Салют во дворе', 'Ещё по кругу']),
  },
]
