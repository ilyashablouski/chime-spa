import { lazy, Suspense, type ReactNode } from 'react'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

const TowerScene = lazy(() => import('@/features/chimes/components/TowerScene/TowerScene'))
const SkyScene = lazy(() => import('@/features/chimes/components/SkyScene/SkyScene'))

type ChimeSceneProps = {
  children?: ReactNode
  fireworks?: boolean
  faceClockSlot?: ReactNode
  className?: string
  towerClassName?: string
}

// Night sky behind the content plus the selected tower with a live clock
export const ChimeScene = ({ children, fireworks, faceClockSlot, className, towerClassName }: ChimeSceneProps) => {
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
      <div className={cn('pointer-events-none absolute right-2 bottom-0 flex items-center gap-30', towerClassName)}>
        {faceClockSlot}
        <div className="h-full">
          <Suspense fallback={null}>
            <TowerScene key={towerId} />
          </Suspense>
        </div>
      </div>
      {children}
    </section>
  )
}
