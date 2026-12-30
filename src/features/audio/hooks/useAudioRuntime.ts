import { useEffect } from 'react'
import { AudioEngine, UPLOAD_PREFIX } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { getAllFileIds } from '@/shared/services/IndexedDbService'

export const useAudioRuntime = () => {
  const audioArmed = useAudioStore((state) => state.audioArmed)

  // Drop metadata of uploads whose files were removed by the browser
  useEffect(() => {
    getAllFileIds()
      .then((keys) => {
        const ids = new Set(keys.map((key) => `${UPLOAD_PREFIX}${String(key)}`))
        useAudioStore.getState().keepUploads(ids)
      })
      .catch(() => undefined)
  }, [])

  // Autoplay permission is lost on reload, so restore it on the first gesture
  useEffect(() => {
    if (!audioArmed) return undefined

    const handleGesture = () => {
      AudioEngine.arm().catch(() => undefined)
    }
    window.addEventListener('pointerdown', handleGesture, { once: true })
    return () => window.removeEventListener('pointerdown', handleGesture)
  }, [audioArmed])
}
