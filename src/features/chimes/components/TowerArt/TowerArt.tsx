import type { Tower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { cn } from '@/shared/lib/utils'

type TowerArtProps = {
  tower: Tower
  className?: string
}

const WINDOW_COLUMNS = [78, 96, 114]
const BATTLEMENTS = [52, 72, 92, 112, 132]

// Illustration placeholder; the clock face is centered at (100, 150) with radius 30
export const TowerArt = ({ tower, className }: TowerArtProps) => {
  const { body, trim, roof } = tower.palette

  if (tower.imageSrc) {
    return <img src={tower.imageSrc} alt={tower.title} className={cn('object-contain', className)} />
  }

  return (
    <svg viewBox="0 0 200 300" role="img" aria-label={tower.title} className={className}>
      <path d="M100 18 72 108h56Z" fill={roof} />
      <path d="m100 2 4 10h11l-9 7 4 11-10-7-10 7 4-11-9-7h11Z" fill={trim} />
      <rect x="66" y="104" width="68" height="90" fill={body} />
      <rect x="62" y="104" width="76" height="6" fill={trim} />
      <circle cx="100" cy="150" r="34" fill={trim} />
      <circle cx="100" cy="150" r="30" fill="#0b1220" />
      <rect x="52" y="192" width="96" height="108" fill={body} />
      <rect x="48" y="192" width="104" height="7" fill={trim} />
      {BATTLEMENTS.map((left) => (
        <rect key={left} x={left} y="182" width="16" height="10" fill={body} />
      ))}
      {WINDOW_COLUMNS.map((left) => (
        <path key={left} d={`M${left} 262v-34q4-9 8 0v34Z`} fill={trim} opacity="0.75" />
      ))}
    </svg>
  )
}
