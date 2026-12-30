import { Canvas } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'
import { BUILDING_CANVAS, getCropWidth } from '@/features/chimes/consts/CHIME_ASSETS'
import { TowerClock } from '@/features/chimes/components/TowerClock'
import { getTower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'

const TowerScene = () => {
  const towerId = useChimeStore((state) => state.towerId)
  const showSecondHand = useChimeStore((state) => state.showSecondHand)
  const tower = getTower(towerId)
  const cropWidth = getCropWidth(tower.crop)
  const frameRef = useRef<HTMLDivElement>(null)

  // Width follows the cropped tower ratio; the canvas must not define the box size
  useLayoutEffect(() => {
    const frame = frameRef.current
    const parent = frame?.parentElement
    if (!frame || !parent) return undefined

    const syncWidth = () => {
      frame.style.width = `${(parent.clientHeight * cropWidth) / BUILDING_CANVAS.height}px`
    }

    syncWidth()
    const observer = new ResizeObserver(syncWidth)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [cropWidth])

  return (
    <div ref={frameRef} className="relative h-full">
      <Canvas
        orthographic
        dpr={[1, 2]}
        camera={{ position: [0, 0, 100], zoom: 1 }}
        gl={{ alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <TowerClock tower={tower} showSecondHand={showSecondHand} />
      </Canvas>
    </div>
  )
}

export default TowerScene
