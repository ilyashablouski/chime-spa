import bigbenBuilding from '@/assets/chimes-assets/buildings/bigben.webp'
import classicBuilding from '@/assets/chimes-assets/buildings/classic.webp'
import minskBuilding from '@/assets/chimes-assets/buildings/minsk.webp'
import spasskayaBuilding from '@/assets/chimes-assets/buildings/spasskaya.webp'
import bigbenFace from '@/assets/chimes-assets/faces/bigben.webp'
import classicFace from '@/assets/chimes-assets/faces/classic.webp'
import minskFace from '@/assets/chimes-assets/faces/minsk.webp'
import spasskayaFace from '@/assets/chimes-assets/faces/spasskaya.webp'
import bigbenHour from '@/assets/chimes-assets/hands/bigben/hour.webp'
import bigbenMinute from '@/assets/chimes-assets/hands/bigben/minute.webp'
import bigbenSecond from '@/assets/chimes-assets/hands/bigben/second.webp'
import classicHour from '@/assets/chimes-assets/hands/classic/hour.webp'
import classicMinute from '@/assets/chimes-assets/hands/classic/minute.webp'
import classicSecond from '@/assets/chimes-assets/hands/classic/second.webp'
import minskHour from '@/assets/chimes-assets/hands/minsk/hour.webp'
import minskMinute from '@/assets/chimes-assets/hands/minsk/minute.webp'
import minskSecond from '@/assets/chimes-assets/hands/minsk/second.webp'
import spasskayaHour from '@/assets/chimes-assets/hands/spasskaya/hour.webp'
import spasskayaMinute from '@/assets/chimes-assets/hands/spasskaya/minute.webp'
import spasskayaSecond from '@/assets/chimes-assets/hands/spasskaya/second.webp'
import bigbenChime from '@/assets/bells-audio/big-ben.mp3'
import classicChime from '@/assets/bells-audio/classic.mp3'
import minskChime from '@/assets/bells-audio/minsk.mp3'
import spasskayaChime from '@/assets/bells-audio/spasskaya.wav'

export const BUILDING_CANVAS = { width: 1920, height: 1080 } as const

export type TowerId = 'spasskaya' | 'bigben' | 'classic' | 'minsk'

export type TowerCrop = { left: number; right: number }

export type TowerAssets = {
  buildingSrc: string
  faceSrc: string
  hands: { hour: string; minute: string; second: string }
  chimeSrc: string
  centerPx: readonly [number, number]
  facePlanePx: number
  // Opaque bounds of the building texture, used to crop empty side margins
  crop: TowerCrop
}

export const TOWER_ASSETS: Record<TowerId, TowerAssets> = {
  spasskaya: {
    buildingSrc: spasskayaBuilding,
    faceSrc: spasskayaFace,
    hands: { hour: spasskayaHour, minute: spasskayaMinute, second: spasskayaSecond },
    chimeSrc: spasskayaChime,
    centerPx: [953.7, 505.1],
    facePlanePx: 110,
    crop: { left: 703, right: 1219 },
  },
  bigben: {
    buildingSrc: bigbenBuilding,
    faceSrc: bigbenFace,
    hands: { hour: bigbenHour, minute: bigbenMinute, second: bigbenSecond },
    chimeSrc: bigbenChime,
    centerPx: [959.3, 568.8],
    facePlanePx: 162.3,
    crop: { left: 809, right: 1115 },
  },
  classic: {
    buildingSrc: classicBuilding,
    faceSrc: classicFace,
    hands: { hour: classicHour, minute: classicMinute, second: classicSecond },
    chimeSrc: classicChime,
    centerPx: [957.4, 394.4],
    facePlanePx: 134.4,
    crop: { left: 769, right: 1151 },
  },
  minsk: {
    buildingSrc: minskBuilding,
    faceSrc: minskFace,
    hands: { hour: minskHour, minute: minskMinute, second: minskSecond },
    chimeSrc: minskChime,
    centerPx: [954, 300.7],
    facePlanePx: 78.5,
    crop: { left: 648, right: 1256 },
  },
}

export const getCropWidth = (crop: TowerCrop) => crop.right - crop.left

export const getFaceStyle = (assets: TowerAssets) => {
  const [centerX, centerY] = assets.centerPx
  const size = assets.facePlanePx

  return {
    left: `${((centerX - size / 2) / BUILDING_CANVAS.width) * 100}%`,
    top: `${((centerY - size / 2) / BUILDING_CANVAS.height) * 100}%`,
    width: `${(size / BUILDING_CANVAS.width) * 100}%`,
  }
}
