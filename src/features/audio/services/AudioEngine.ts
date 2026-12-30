import { getBuiltinChimeSrc } from '@/features/chimes/consts/CHIMES_CATALOG'
import { getBuiltinTrackSrc } from '@/features/playlist/consts/PLAYLIST_CATALOG'
import { getFile } from '@/shared/services/IndexedDbService'

export type AudioChannel = 'chime' | 'music'

type PlayOptions = {
  channel: AudioChannel
  volume: number
  onEnded?: () => void
}

type ResolvedAudio = { kind: 'url'; url: string } | { kind: 'blob'; blob: Blob }

export const UPLOAD_PREFIX = 'upload:'

// Tiny silent clip used only to unlock autoplay after a user gesture
const SILENCE_SRC = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQIAAAAAAA=='

const resolveAudio = async (audioId: string): Promise<ResolvedAudio> => {
  if (audioId.startsWith(UPLOAD_PREFIX)) {
    const file = await getFile(audioId.slice(UPLOAD_PREFIX.length))
    if (!file) throw new Error('Audio file is missing')
    return { kind: 'blob', blob: file }
  }

  const builtinSrc = getBuiltinChimeSrc(audioId) ?? getBuiltinTrackSrc(audioId)
  if (!builtinSrc) throw new Error('Audio file is missing')
  return { kind: 'url', url: builtinSrc }
}

const readDurationMs = (url: string) =>
  new Promise<number>((resolve, reject) => {
    const probe = new Audio()
    probe.preload = 'metadata'
    probe.onloadedmetadata = () => resolve(probe.duration * 1000)
    probe.onerror = () => reject(new Error('Audio metadata is missing'))
    probe.src = url
  })

const isAbortError = (error: unknown) => error instanceof DOMException && error.name === 'AbortError'

const unlockElement = async (element: HTMLAudioElement) => {
  element.src = SILENCE_SRC
  try {
    await element.play()
  } catch (error) {
    // pause() or a newer load can interrupt the silent unlock clip
    if (!isAbortError(error)) throw error
  }
  element.pause()
}

// Persistent media elements keep the autoplay permission granted by a user gesture
class AudioEngineService {
  private element = new Audio()
  private salute = new Audio()
  private objectUrl = ''
  private requestId = 0
  private unlocked = false
  private saluteUnlocked = false
  private channel: AudioChannel | null = null
  private audioId: string | null = null
  private durationCache = new Map<string, number>()

  private load(source: ResolvedAudio | { kind: 'url'; url: string }) {
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl)
    this.objectUrl = source.kind === 'blob' ? URL.createObjectURL(source.blob) : ''
    this.element.src = source.kind === 'blob' ? this.objectUrl : source.url
  }

  async getDurationMs(audioId: string) {
    const cached = this.durationCache.get(audioId)
    if (cached) return cached

    const source = await resolveAudio(audioId)
    const objectUrl = source.kind === 'blob' ? URL.createObjectURL(source.blob) : ''
    const durationMs = await readDurationMs(source.kind === 'blob' ? objectUrl : source.url)
    if (objectUrl) URL.revokeObjectURL(objectUrl)

    if (Number.isFinite(durationMs) && durationMs > 0) this.durationCache.set(audioId, durationMs)
    return durationMs
  }

  async arm() {
    if (!this.unlocked) {
      const request = ++this.requestId
      this.element.onended = null
      this.audioId = null
      this.load({ kind: 'url', url: SILENCE_SRC })
      try {
        await this.element.play()
      } catch (error) {
        if (!isAbortError(error) || request === this.requestId) throw error
      }
      this.unlocked = true
      if (request === this.requestId) this.element.pause()
    }

    if (!this.saluteUnlocked) {
      this.salute.onended = null
      await unlockElement(this.salute)
      this.saluteUnlocked = true
    }
  }

  async play(audioId: string, { channel, volume, onEnded }: PlayOptions) {
    const request = ++this.requestId
    this.element.onended = null
    this.element.pause()
    const source = await resolveAudio(audioId)
    if (request !== this.requestId) return

    this.load(source)
    this.channel = channel
    this.audioId = audioId
    this.element.volume = volume
    this.element.onended = onEnded ?? null

    try {
      await this.element.play()
      this.unlocked = true
    } catch (error) {
      // A newer request interrupting this one is expected
      if (request === this.requestId) throw error
    }
  }

  async playSalute(source: string, volume: number) {
    this.salute.onended = null
    this.salute.src = source
    this.salute.volume = volume
    this.salute.currentTime = 0
    await this.salute.play()
    this.saluteUnlocked = true
    return this.salute
  }

  stopSalute() {
    this.salute.onended = null
    this.salute.pause()
    this.salute.currentTime = 0
  }

  getSaluteElement() {
    return this.salute
  }

  pause() {
    this.element.pause()
  }

  async resume(audioId: string) {
    if (this.audioId !== audioId || this.element.ended) return false
    await this.element.play()
    return true
  }

  stop() {
    this.requestId += 1
    this.element.onended = null
    this.element.pause()
    this.audioId = null
  }

  setVolume(channel: AudioChannel, volume: number) {
    if (this.channel === channel) this.element.volume = volume
  }
}

export const AudioEngine = new AudioEngineService()
