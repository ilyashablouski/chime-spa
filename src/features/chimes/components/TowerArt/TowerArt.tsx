import { useEffect, useRef } from 'react'
import { BUILDING_CANVAS, getCropWidth, getFaceStyle } from '@/features/chimes/consts/CHIME_ASSETS'
import type { Tower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { getClockTurns } from '@/features/chimes/utils/clockAngles'
import { cn } from '@/shared/lib/utils'

type TowerArtProps = {
  tower: Tower
  className?: string
}

export const TowerArt = ({ tower, className }: TowerArtProps) => {
  const showSecondHand = useChimeStore((state) => state.showSecondHand)
  const hourRef = useRef<HTMLImageElement>(null)
  const minuteRef = useRef<HTMLImageElement>(null)
  const secondRef = useRef<HTMLImageElement>(null)
  const cropWidth = getCropWidth(tower.crop)
  const faceStyle = getFaceStyle(tower)

  useEffect(() => {
    let frameId = 0

    const tick = () => {
      const turns = getClockTurns(new Date())
      if (hourRef.current) hourRef.current.style.transform = `rotate(${turns.hour * 360}deg)`
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${turns.minute * 360}deg)`
      if (secondRef.current) secondRef.current.style.transform = `rotate(${turns.second * 360}deg)`
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [showSecondHand, tower.id])

  return (
    <div
      role="img"
      aria-label={tower.title}
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio: `${cropWidth} / ${BUILDING_CANVAS.height}` }}
    >
      <div
        className="absolute top-0 h-full"
        style={{
          width: `${(BUILDING_CANVAS.width / cropWidth) * 100}%`,
          left: `${(-tower.crop.left / cropWidth) * 100}%`,
        }}
      >
        <img src={tower.buildingSrc} alt="" draggable={false} className="absolute inset-0 size-full" />
        <img src={tower.faceSrc} alt="" draggable={false} className="absolute" style={faceStyle} />
        <img
          ref={hourRef}
          src={tower.hands.hour}
          alt=""
          draggable={false}
          className="absolute origin-center"
          style={faceStyle}
        />
        <img
          ref={minuteRef}
          src={tower.hands.minute}
          alt=""
          draggable={false}
          className="absolute origin-center"
          style={faceStyle}
        />
        {showSecondHand ? (
          <img
            ref={secondRef}
            src={tower.hands.second}
            alt=""
            draggable={false}
            className="absolute origin-center"
            style={faceStyle}
          />
        ) : null}
      </div>
    </div>
  )
}
