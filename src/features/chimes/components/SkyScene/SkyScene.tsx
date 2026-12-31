import { Stars } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { lazy, Suspense } from 'react'
import { FallingSnow, SKY_SNOW_SCENE_ID } from '@/features/chimes/components/FallingSnow'

const FireworksShow = lazy(() =>
  import('@/features/chimes/components/FireworksShow/FireworksShow').then((module) => ({
    default: module.FireworksShow,
  })),
)

type SkySceneProps = {
  fireworks?: boolean
}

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
    <FallingSnow sceneId={SKY_SNOW_SCENE_ID} />
  </div>
)

export default SkyScene
