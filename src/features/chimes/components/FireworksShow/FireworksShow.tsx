import { useEffect, useRef } from 'react'
import { Fireworks, type FireworksOptions } from 'fireworks-js'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { startFireworksSound } from './playFireworksSound'

const FIREWORKS_OPTIONS: FireworksOptions = {
  autoresize: true,
  opacity: 0.55,
  acceleration: 1.05,
  friction: 0.96,
  gravity: 1.5,
  particles: 90,
  traceLength: 3,
  traceSpeed: 10,
  explosion: 6,
  intensity: 24,
  flickering: 50,
  hue: { min: 0, max: 360 },
  delay: { min: 16, max: 34 },
  rocketsPoint: { min: 50, max: 50 },
  brightness: { min: 50, max: 80 },
  decay: { min: 0.015, max: 0.03 },
  mouse: { click: false, move: false, max: 1 },
}

export const FireworksShow = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fireworks = reduceMotion ? null : new Fireworks(container, FIREWORKS_OPTIONS)
    fireworks?.start()

    const sound = startFireworksSound(useAudioStore.getState().musicVolume)
    let cancelled = false

    const handleGesture = () => {
      void AudioEngine.arm()
        .catch(() => undefined)
        .then(() => {
          if (!cancelled) sound.retry()
        })
    }
    window.addEventListener('pointerdown', handleGesture, { once: true })

    void sound.finished.then(() => {
      if (!cancelled) fireworks?.stop(true)
    })

    return () => {
      cancelled = true
      window.removeEventListener('pointerdown', handleGesture)
      sound.stop()
      fireworks?.stop(true)
    }
  }, [])

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 [&>canvas]:size-full" />
}
