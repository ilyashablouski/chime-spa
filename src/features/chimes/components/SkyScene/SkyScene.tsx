import { Stars } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { lazy, Suspense } from 'react'
import Snowfall from 'react-snowfall'

const FireworksShow = lazy(() =>
  import('@/features/chimes/components/FireworksShow/FireworksShow').then((module) => ({
    default: module.FireworksShow,
  })),
)

type SkySceneProps = {
  fireworks?: boolean
}

const SNOW_SPEED: [number, number] = [0.25, 0.8]
const SNOW_WIND: [number, number] = [-0.3, 0.4]
const SNOW_RADIUS: [number, number] = [0.6, 2.2]
const SNOW_OPACITY: [number, number] = [0.4, 0.85]
const SNOW_STYLE = { pointerEvents: 'none' } as const

const SkyScene = ({ fireworks = false }: SkySceneProps) => (
  <div className="relative size-full">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 50 }} gl={{ alpha: true }}>
      <Stars radius={60} depth={30} count={1500} factor={3} saturation={0} fade speed={0.6} />
    </Canvas>
    {fireworks ? (
      <Suspense fallback={null}>
        <FireworksShow />
      </Suspense>
    ) : null}
    <Snowfall
      color="#e8eefc"
      snowflakeCount={90}
      speed={SNOW_SPEED}
      wind={SNOW_WIND}
      radius={SNOW_RADIUS}
      opacity={SNOW_OPACITY}
      style={SNOW_STYLE}
    />
  </div>
)

export default SkyScene
