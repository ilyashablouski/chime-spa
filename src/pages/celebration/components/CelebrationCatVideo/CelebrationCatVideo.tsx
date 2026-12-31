import { useEffect, useRef } from 'react'
import catVideoSrc from '@/assets/images/cat.mp4'

const CAT_VIDEO_SIZE = 112
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const CelebrationCatVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    if (window.matchMedia(REDUCE_MOTION_QUERY).matches) {
      video.pause()
      return
    }

    void video.play().catch(() => undefined)
  }, [])

  return (
    <video
      ref={videoRef}
      src={catVideoSrc}
      width={CAT_VIDEO_SIZE}
      height={CAT_VIDEO_SIZE}
      className="size-36 rounded-2xl object-cover sm:size-44"
      autoPlay
      loop
      muted
      playsInline
      aria-label="Видео с котом"
    />
  )
}
