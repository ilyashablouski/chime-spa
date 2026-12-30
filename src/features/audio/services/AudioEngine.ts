import { synthesizeChimeBlob, synthesizeSilence, synthesizeTrackBlob } from '@/features/audio/utils/synthesizeAudio'
import { getFile } from '@/shared/services/IndexedDbService'

export type AudioChannel = 'chime' | 'music'

type PlayOptions = {
  channel: AudioChannel
  volume: number
  onEnded?: () => void
}

export const UPLOAD_PREFIX = 'upload:'

const resolveBlob = async (audioId: string) => {
  if (audioId.startsWith(UPLOAD_PREFIX)) {
    const file = await getFile(audioId.slice(UPLOAD_PREFIX.length))
    if (!file) throw new Error('Audio file is missing')
    return file
  }

  return audioId.startsWith('chime-') ? synthesizeChimeBlob(audioId) : synthesizeTrackBlob(audioId)
}

// A single media element keeps the autoplay permission granted by a user gesture
class AudioEngineService {
  private element = new Audio()
  private objectUrl = ''
  private requestId = 0
  private unlocked = false
  private channel: AudioChannel | null = null
  private audioId: string | null = null

  private load(blob: Blob) {
    URL.revokeObjectURL(this.objectUrl)
    this.objectUrl = URL.createObjectURL(blob)
    this.element.src = this.objectUrl
  }

  async arm() {
    if (this.unlocked) return

    const request = ++this.requestId
    this.element.onended = null
    this.audioId = null
    this.load(synthesizeSilence())
    await this.element.play()
    this.unlocked = true
    if (request === this.requestId) this.element.pause()
  }

  async play(audioId: string, { channel, volume, onEnded }: PlayOptions) {
    const request = ++this.requestId
    this.element.onended = null
    this.element.pause()
    const blob = await resolveBlob(audioId)
    if (request !== this.requestId) return

    this.load(blob)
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
