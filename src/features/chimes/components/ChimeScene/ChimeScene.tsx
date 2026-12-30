import { lazy, Suspense, type ReactNode } from 'react'
import { TowerArt } from '@/features/chimes/components/TowerArt'
import { getTower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

const ClockScene = lazy(() => import('@/features/chimes/components/ClockScene/ClockScene'))
const SkyScene = lazy(() => import('@/features/chimes/components/SkyScene/SkyScene'))

type ChimeSceneProps = {
  children?: ReactNode
  fireworks?: boolean
  className?: string
  towerClassName?: string
}

// Night sky behind the content plus the selected tower with a live 3D clock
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
      <div className={cn('pointer-events-none absolute right-0 bottom-0 aspect-[2/3]', towerClassName)}>
        <TowerArt tower={getTower(towerId)} className="size-full" />
        {/* Overlay matches the clock face of the illustration */}
        <div aria-hidden className="absolute top-[40%] left-[35%] h-[20%] w-[30%]">
          <Suspense fallback={null}>
            <ClockScene />
          </Suspense>
        </div>
      </div>
      {children}
    </section>
  )
}
