import { useEffect, useRef } from 'react'
import { getTower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { getClockTurns } from '@/features/chimes/utils/clockAngles'
import { cn } from '@/shared/lib/utils'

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
    </div>
  )
}
