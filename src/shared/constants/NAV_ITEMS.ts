import { AlarmClock, Clock, House, Image, Music, Settings, TreePine } from 'lucide-react'
import { ROUTES } from '@/shared/constants/routes'

export const NAV_ITEMS = [
  { path: ROUTES.HOME, label: 'Главная', shortLabel: 'Главная', subtitle: 'Ваш идеальный Новый год', Icon: House },
  { path: ROUTES.COUNTDOWN, label: 'Обратный отсчёт', shortLabel: 'Отсчёт', subtitle: 'Сколько осталось до боя', Icon: Clock },
  { path: ROUTES.CHIMES, label: 'Куранты', shortLabel: 'Куранты', subtitle: 'Башня и звук боя', Icon: AlarmClock },
  { path: ROUTES.PLAYLIST, label: 'Плейлист', shortLabel: 'Плейлист', subtitle: 'Музыка после боя', Icon: Music },
  { path: ROUTES.GALLERY, label: 'Галерея', shortLabel: 'Галерея', subtitle: 'Четыре башни с боем', Icon: Image },
  { path: ROUTES.TREE, label: 'Ёлка', shortLabel: 'Ёлка', subtitle: 'Украсьте ёлку своими шариками', Icon: TreePine },
  { path: ROUTES.SETTINGS, label: 'Настройки', shortLabel: 'Настройки', subtitle: 'Звук и уведомления', Icon: Settings },
]

export const MOBILE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.path !== ROUTES.SETTINGS)
