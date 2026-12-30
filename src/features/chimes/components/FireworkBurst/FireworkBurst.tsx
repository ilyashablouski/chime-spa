import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { AdditiveBlending, type Points, type PointsMaterial } from 'three'

type FireworkBurstProps = {
  position: [number, number, number]
  color: string
  delay: number
}

const PARTICLES = 140
const DURATION = 2.4

// Evenly spread directions on a sphere (golden angle), computed once
const DIRECTIONS = new Float32Array(
  Array.from({ length: PARTICLES }, (_, index) => {
    const height = 1 - (2 * (index + 0.5)) / PARTICLES
    const radius = Math.sqrt(1 - height * height)
    const angle = index * 2.39996
    const reach = 0.7 + 0.3 * ((index * 7) % 10) / 10
    return [Math.cos(angle) * radius * reach, height * reach, Math.sin(angle) * radius * reach]
  }).flat(),
)

export const FireworkBurst = ({ position, color, delay }: FireworkBurstProps) => {
  const pointsRef = useRef<Points>(null)
  const materialRef = useRef<PointsMaterial>(null)

  useFrame(({ clock }) => {
    const progress = ((clock.elapsedTime + delay) % DURATION) / DURATION
    pointsRef.current?.scale.setScalar(0.1 + (1 - (1 - progress) ** 3) * 1.8)
    if (materialRef.current) materialRef.current.opacity = 1 - progress
  })

  return (
    <points ref={pointsRef} position={position}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[DIRECTIONS, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        color={color}
        size={0.07}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}
