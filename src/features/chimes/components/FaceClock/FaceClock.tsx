import { useEffect, useRef } from 'react'
import hatSrc from '@/assets/images/decorations/hat.avif'
import { getTower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { getClockTurns } from '@/features/chimes/utils/clockAngles'
import { cn } from '@/shared/lib/utils'

const HAT_IMAGE_WIDTH = 700
const HAT_IMAGE_HEIGHT = 623

type FaceClockProps = {
  className?: string
}

export const FaceClock = ({ className }: FaceClockProps) => {
  const towerId = useChimeStore((state) => state.towerId)
  const showSecondHand = useChimeStore((state) => state.showSecondHand)
  const tower = getTower(towerId)
  const hourRef = useRef<HTMLImageElement>(null)
  const minuteRef = useRef<HTMLImageElement>(null)
  const secondRef = useRef<HTMLImageElement>(null)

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
      aria-label={`Циферблат: ${tower.title}`}
      className={cn('relative z-[2] aspect-square size-36 xl:size-52', className)}
    >
      <img src={tower.faceSrc} alt="" draggable={false} className="absolute inset-0 size-full" />
      <img ref={hourRef} src={tower.hands.hour} alt="" draggable={false} className="absolute inset-0 size-full origin-center" />
      <img
        ref={minuteRef}
        src={tower.hands.minute}
        alt=""
        draggable={false}
        className="absolute inset-0 size-full origin-center"
      />
      {showSecondHand ? (
        <img
          ref={secondRef}
          src={tower.hands.second}
          alt=""
          draggable={false}
          className="absolute inset-0 size-full origin-center"
        />
      ) : null}
      {/* Santa hat sits on the dial, not on the tower */}
      <img
        src={hatSrc}
        alt=""
        width={HAT_IMAGE_WIDTH}
        height={HAT_IMAGE_HEIGHT}
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute -top-[28%] left-[60%] z-[3] w-[84%] max-w-none -translate-x-1/2 -rotate-8 select-none"
      />
    </div>
  )
}
