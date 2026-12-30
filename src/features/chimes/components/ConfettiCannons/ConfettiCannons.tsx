import { useEffect } from 'react'

const CANNON_MS = 2800
const CONFETTI_COLORS = ['#ffd27a', '#f8deb1', '#fb7185', '#a78bfa', '#e8eefc', '#88ff5a']

export const ConfettiCannons = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let cancelled = false
    let frameId = 0
    let resetConfetti: (() => void) | undefined

    void import('canvas-confetti').then(({ default: confetti }) => {
      if (cancelled) return

      resetConfetti = () => confetti.reset()
      const endAt = Date.now() + CANNON_MS

      const shoot = () => {
        // Fresh origin objects: canvas-confetti mutates origin.x/y while resolving them
        confetti({
          particleCount: 7,
          angle: 60,
          spread: 55,
          startVelocity: 55,
          origin: { x: 0, y: 0.7 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        })
        confetti({
          particleCount: 7,
          angle: 120,
          spread: 55,
          startVelocity: 55,
          origin: { x: 1, y: 0.7 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        })
        if (Date.now() < endAt) frameId = requestAnimationFrame(shoot)
      }

      frameId = requestAnimationFrame(shoot)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frameId)
      resetConfetti?.()
    }
  }, [])

  return null
}
