import { useEffect, useRef } from 'react'
import {
  createSnowfall,
  drawSnowfall,
  updateSnowflake,
  type SnowflakeFlake,
} from './FallingSnow.utils'

const TARGET_FRAME_MS = 1000 / 60

export const FallingSnow = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    if (!context) return undefined

    let flakes: SnowflakeFlake[] = []
    let frameId = 0
    let lastTime = performance.now()
    let canvasWidth = 0
    let canvasHeight = 0

    const paint = () => {
      if (canvasWidth === 0 || canvasHeight === 0) return
      drawSnowfall(context, flakes, canvasWidth, canvasHeight)
    }

    const syncSize = () => {
      const nextWidth = canvas.offsetWidth
      const nextHeight = canvas.offsetHeight
      if (nextWidth === 0 || nextHeight === 0) return

      if (canvasWidth > 0 && canvasHeight > 0 && flakes.length > 0) {
        const scaleX = nextWidth / canvasWidth
        const scaleY = nextHeight / canvasHeight
        for (const flake of flakes) {
          flake.posX *= scaleX
          flake.posY *= scaleY
        }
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
      const frames = (now - lastTime) / TARGET_FRAME_MS
      lastTime = now

      if (canvasWidth > 0 && canvasHeight > 0) {
        for (const flake of flakes) {
          updateSnowflake(flake, canvasWidth, canvasHeight, frames)
        }
        paint()
      }

      frameId = requestAnimationFrame(drawFrame)
    }

    syncSize()
    const observer = new ResizeObserver(syncSize)
    observer.observe(canvas)
    frameId = requestAnimationFrame(drawFrame)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
