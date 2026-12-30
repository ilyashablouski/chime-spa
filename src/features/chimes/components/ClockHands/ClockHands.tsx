import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

const MARKS = Array.from({ length: 12 }, (_, index) => (index / 12) * Math.PI * 2)

const HANDS = [
  { id: 'hour', length: 0.55, width: 0.08, color: '#f3dca0', getTurns: (date: Date) => ((date.getHours() % 12) + date.getMinutes() / 60) / 12 },
  { id: 'minute', length: 0.8, width: 0.05, color: '#f3dca0', getTurns: (date: Date) => (date.getMinutes() + date.getSeconds() / 60) / 60 },
  { id: 'second', length: 0.88, width: 0.02, color: '#ff6b6b', getTurns: (date: Date) => date.getSeconds() / 60 },
]

export const ClockHands = () => {
  const handsRef = useRef<(Group | null)[]>([])

  useFrame(() => {
    const now = new Date()
    HANDS.forEach((hand, index) => {
      const group = handsRef.current[index]
      if (group) group.rotation.z = -hand.getTurns(now) * Math.PI * 2
    })
  })

  return (
    <group>
      <mesh>
        <ringGeometry args={[0.96, 1.03, 64]} />
        <meshBasicMaterial color="#e8c27a" />
      </mesh>
      {MARKS.map((angle) => (
        <mesh key={angle} position={[Math.sin(angle) * 0.84, Math.cos(angle) * 0.84, 0]} rotation={[0, 0, -angle]}>
          <planeGeometry args={[0.04, 0.14]} />
          <meshBasicMaterial color="#e8c27a" />
        </mesh>
      ))}
      {HANDS.map((hand, index) => (
        <group
          key={hand.id}
          ref={(group) => {
            handsRef.current[index] = group
          }}
        >
          <mesh position={[0, hand.length / 2, 0.01 * (index + 1)]}>
            <planeGeometry args={[hand.width, hand.length]} />
            <meshBasicMaterial color={hand.color} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
