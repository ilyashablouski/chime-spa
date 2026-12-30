import { Canvas } from '@react-three/fiber'
import { ClockHands } from '@/features/chimes/components/ClockHands'

const ClockScene = () => (
  <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 3.5], fov: 35 }} gl={{ alpha: true }}>
    <ClockHands />
  </Canvas>
)

export default ClockScene
