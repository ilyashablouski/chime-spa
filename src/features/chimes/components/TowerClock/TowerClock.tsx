import { useTexture } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'
import { SRGBColorSpace, type Mesh, type Texture } from 'three'
import { BUILDING_CANVAS } from '@/features/chimes/consts/CHIME_ASSETS'
import type { Tower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { getClockTurns } from '@/features/chimes/utils/clockAngles'

type TowerClockProps = {
  tower: Tower
  showSecondHand: boolean
}

const prepareTexture = (texture: Texture) => {
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
}

export const TowerClock = ({ tower, showSecondHand }: TowerClockProps) => {
  const viewport = useThree((state) => state.viewport)
  const textures = useTexture({
    building: tower.buildingSrc,
    face: tower.faceSrc,
    hour: tower.hands.hour,
    minute: tower.hands.minute,
    second: tower.hands.second,
  })
  const hourRef = useRef<Mesh>(null)
  const minuteRef = useRef<Mesh>(null)
  const secondRef = useRef<Mesh>(null)

  useLayoutEffect(() => {
    Object.values(textures).forEach(prepareTexture)
  }, [textures])

  useFrame(() => {
    const turns = getClockTurns(new Date())
    if (hourRef.current) hourRef.current.rotation.z = -turns.hour * Math.PI * 2
    if (minuteRef.current) minuteRef.current.rotation.z = -turns.minute * Math.PI * 2
    if (secondRef.current) secondRef.current.rotation.z = -turns.second * Math.PI * 2
  })

  const scale = viewport.height / BUILDING_CANVAS.height
  const cropCenterX = (tower.crop.left + tower.crop.right) / 2 - BUILDING_CANVAS.width / 2
  const faceX = tower.centerPx[0] - BUILDING_CANVAS.width / 2
  const faceY = BUILDING_CANVAS.height / 2 - tower.centerPx[1]
  const faceSize = tower.facePlanePx

  return (
    <group scale={scale} position={[-cropCenterX * scale, 0, 0]}>
      <mesh>
        <planeGeometry args={[BUILDING_CANVAS.width, BUILDING_CANVAS.height]} />
        <meshBasicMaterial map={textures.building} transparent depthWrite={false} />
      </mesh>
      <mesh position={[faceX, faceY, 1]}>
        <planeGeometry args={[faceSize, faceSize]} />
        <meshBasicMaterial map={textures.face} transparent depthWrite={false} />
      </mesh>
      <mesh ref={hourRef} position={[faceX, faceY, 2]}>
        <planeGeometry args={[faceSize, faceSize]} />
        <meshBasicMaterial map={textures.hour} transparent depthWrite={false} />
      </mesh>
      <mesh ref={minuteRef} position={[faceX, faceY, 3]}>
        <planeGeometry args={[faceSize, faceSize]} />
        <meshBasicMaterial map={textures.minute} transparent depthWrite={false} />
      </mesh>
      {showSecondHand ? (
        <mesh ref={secondRef} position={[faceX, faceY, 4]}>
          <planeGeometry args={[faceSize, faceSize]} />
          <meshBasicMaterial map={textures.second} transparent depthWrite={false} />
        </mesh>
      ) : null}
    </group>
  )
}
