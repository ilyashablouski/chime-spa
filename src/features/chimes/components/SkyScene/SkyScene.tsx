import { Sparkles, Stars } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { FireworkBurst } from '@/features/chimes/components/FireworkBurst'

type SkySceneProps = {
  fireworks?: boolean
}

const BURSTS = [
  { id: 'gold', position: [-3.2, 1.4, -1], color: '#ffd27a', delay: 0 },
  { id: 'violet', position: [2.8, 1.8, -2], color: '#a78bfa', delay: 0.8 },
  { id: 'rose', position: [0.4, 2.4, -3], color: '#fb7185', delay: 1.6 },
] satisfies { id: string; position: [number, number, number]; color: string; delay: number }[]

const SkyScene = ({ fireworks = false }: SkySceneProps) => (
  <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 50 }} gl={{ alpha: true }}>
    <Stars radius={60} depth={30} count={1500} factor={3} saturation={0} fade speed={0.6} />
    <Sparkles count={50} scale={[12, 7, 2]} size={2} speed={0.3} color="#e8c27a" />
    {fireworks
      ? BURSTS.map((burst) => (
          <FireworkBurst key={burst.id} position={burst.position} color={burst.color} delay={burst.delay} />
        ))
      : null}
  </Canvas>
)

export default SkyScene
