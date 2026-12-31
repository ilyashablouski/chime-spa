import { lazy, Suspense, type ReactNode } from 'react'
import snowdriftMobSrc from '@/assets/images/snowdrift-mob.avif'
import snowdriftSrc from '@/assets/images/snowdrift.avif'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

const SNOWDRIFT_WIDTH = 2172
const SNOWDRIFT_HEIGHT = 724
// Matches the app md breakpoint used by the mobile chrome
const DESKTOP_SNOWDRIFT_MEDIA = '(min-width: 768px)'

const TowerScene = lazy(() => import('@/features/chimes/components/TowerScene/TowerScene'))
const SkyScene = lazy(() => import('@/features/chimes/components/SkyScene/SkyScene'))

type ChimeSceneProps = {
  children?: ReactNode
  fireworks?: boolean
  faceClockSlot?: ReactNode
  snowmanSlot?: ReactNode
  leftSlot?: ReactNode
  className?: string
  towerClassName?: string
}

// Night sky behind the content plus the selected tower with a live clock
export const ChimeScene = ({
  children,
  fireworks,
  faceClockSlot,
  snowmanSlot,
  leftSlot,
  className,
  towerClassName,
}: ChimeSceneProps) => {
  const towerId = useChimeStore((state) => state.towerId)

  return (
    <section
      className={cn('relative isolate overflow-hidden bg-gradient-to-br from-[#0a1228] to-[#151c45]', className)}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <SkyScene fireworks={fireworks} />
        </Suspense>
      </div>
      {leftSlot ? (
        <div className="pointer-events-none absolute -bottom-4 left-1 z-0 h-[36%] sm:left-3 sm:h-full">{leftSlot}</div>
      ) : null}
      <div className={cn('pointer-events-none absolute right-2 bottom-0 flex items-center', towerClassName)}>
        {faceClockSlot ? (
          <div className="relative flex shrink-0 items-center self-stretch">
            {snowmanSlot ? (
              <div className="absolute right-full bottom-0 mr-3 translate-y-[10%]">{snowmanSlot}</div>
            ) : null}
            {faceClockSlot}
          </div>
        ) : snowmanSlot ? (
          <div className="mr-3 shrink-0 translate-y-[10%] self-end">{snowmanSlot}</div>
        ) : null}
        <div className={cn('h-full shrink-0', snowmanSlot && !faceClockSlot ? 'ml-6' : null)}>
          <Suspense fallback={null}>
            <TowerScene key={towerId} />
          </Suspense>
        </div>
      </div>
      <picture className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] block">
        <source media={DESKTOP_SNOWDRIFT_MEDIA} srcSet={snowdriftSrc} />
        <img
          src={snowdriftMobSrc}
          alt=""
          width={SNOWDRIFT_WIDTH}
          height={SNOWDRIFT_HEIGHT}
          className="h-auto w-full"
        />
      </picture>
      <div className="relative z-10 w-full">{children}</div>
    </section>
  )
}
