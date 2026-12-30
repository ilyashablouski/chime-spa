import { lazy, Suspense, type ReactNode } from 'react'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

const TowerScene = lazy(() => import('@/features/chimes/components/TowerScene/TowerScene'))
const SkyScene = lazy(() => import('@/features/chimes/components/SkyScene/SkyScene'))

type ChimeSceneProps = {
  children?: ReactNode
  fireworks?: boolean
  className?: string
  towerClassName?: string
}

// Night sky behind the content plus the selected tower with a live clock
export const ChimeScene = ({ children, fireworks, className, towerClassName }: ChimeSceneProps) => {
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
      <div className={cn('pointer-events-none absolute right-0 bottom-0 md:right-8', towerClassName)}>
        <Suspense fallback={null}>
          <TowerScene key={towerId} />
        </Suspense>
      </div>
      {children}
    </section>
  )
}
