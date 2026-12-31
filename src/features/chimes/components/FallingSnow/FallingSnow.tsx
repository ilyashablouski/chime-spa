import { useEffect, useRef } from 'react'
import {
  cloneSnowfall,
  createSnowfall,
  drawSnowfall,
  readSnowSession,
  scaleSnowfall,
  updateSnowflake,
  writeSnowSession,
  type SnowflakeFlake,
} from './FallingSnow.utils'

const TARGET_FRAME_MS = 1000 / 60
// Cap catch-up after a paused tab so flakes do not jump and restart from the top
const MAX_SNOW_FRAME_STEP = 3

export const SKY_SNOW_SCENE_ID = 'sky'
export const TREE_SNOW_SCENE_ID = 'tree'

type FallingSnowProps = {
  sceneId: string
}

export const FallingSnow = ({ sceneId }: FallingSnowProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    if (!context) return undefined

    const restoredSession = readSnowSession(sceneId)
    let flakes: SnowflakeFlake[] = restoredSession ? cloneSnowfall(restoredSession.flakes) : []
    let frameId = 0
    let lastTime = performance.now()
    let canvasWidth = restoredSession?.width ?? 0
    let canvasHeight = restoredSession?.height ?? 0

    const paint = () => {
      if (canvasWidth === 0 || canvasHeight === 0) return
      drawSnowfall(context, flakes, canvasWidth, canvasHeight)
    }

    const syncSize = () => {
      const nextWidth = canvas.offsetWidth
      const nextHeight = canvas.offsetHeight
      if (nextWidth === 0 || nextHeight === 0) return

      if (canvasWidth > 0 && canvasHeight > 0 && flakes.length > 0) {
        scaleSnowfall(flakes, nextWidth / canvasWidth, nextHeight / canvasHeight)
      } else {
        flakes = createSnowfall(nextWidth, nextHeight)
      }

      canvasWidth = nextWidth
      canvasHeight = nextHeight
      canvas.width = nextWidth
      canvas.height = nextHeight
      paint()
    }

    const drawFrame = (now: number) => {
      const frames = Math.min((now - lastTime) / TARGET_FRAME_MS, MAX_SNOW_FRAME_STEP)
      lastTime = now

      if (canvasWidth > 0 && canvasHeight > 0) {
        for (const flake of flakes) {
          updateSnowflake(flake, canvasWidth, canvasHeight, frames)
        }
        paint()
      }

      frameId = requestAnimationFrame(drawFrame)
    }

    const handleVisibilityChange = () => {
      lastTime = performance.now()
    }

    syncSize()
    const observer = new ResizeObserver(syncSize)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    frameId = requestAnimationFrame(drawFrame)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      cancelAnimationFrame(frameId)
      writeSnowSession(sceneId, {
        flakes,
        width: canvasWidth,
        height: canvasHeight,
      })
    }
  }, [sceneId])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
