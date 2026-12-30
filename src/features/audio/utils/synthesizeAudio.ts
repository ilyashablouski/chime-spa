const SAMPLE_RATE = 22_050

type Note = { start: number; frequency: number; decay: number; gain: number }

// Partials give each strike a metallic bell timbre
const PARTIALS = [
  { ratio: 1, gain: 1 },
  { ratio: 2.01, gain: 0.45 },
  { ratio: 2.99, gain: 0.2 },
]

const CHIME_PRESETS: Record<string, { pitches: number[]; step: number; decay: number }> = {
  'chime-spasskaya': { pitches: [392, 330, 349, 262], step: 0.9, decay: 1.8 },
  'chime-bigben': { pitches: [330, 415, 370, 247, 330, 370, 415, 330], step: 0.75, decay: 2 },
  'chime-classic': { pitches: [523, 523, 523, 523], step: 1.1, decay: 1.4 },
  'chime-bells': { pitches: [659, 784, 880, 988, 784, 659, 587, 784], step: 0.45, decay: 0.9 },
}

const SCALE = [262, 294, 330, 392, 440, 523, 587, 659]

const encodeWav = (samples: Float32Array) => {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const writeText = (offset: number, text: string) =>
    [...text].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)))

  writeText(0, 'RIFF')
  view.setUint32(4, 36 + samples.length * 2, true)
  writeText(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeText(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((sample, index) => {
    view.setInt16(44 + index * 2, Math.max(-1, Math.min(1, sample)) * 0x7fff, true)
  })

  return new Blob([view], { type: 'audio/wav' })
}

const renderNotes = (notes: Note[], duration: number) => {
  const samples = new Float32Array(Math.floor(duration * SAMPLE_RATE))

  for (const note of notes) {
    const offset = Math.floor(note.start * SAMPLE_RATE)
    for (let index = offset; index < samples.length; index += 1) {
      const time = (index - offset) / SAMPLE_RATE
      if (time > note.decay * 2) break
      const envelope = Math.min(1, time * 200) * Math.exp((-3 * time) / note.decay)
      for (const partial of PARTIALS) {
        samples[index] +=
          Math.sin(2 * Math.PI * note.frequency * partial.ratio * time) * envelope * note.gain * partial.gain
      }
    }
  }

  return encodeWav(samples)
}

export const synthesizeSilence = () => renderNotes([], 0.05)

export const synthesizeChimeBlob = (chimeId: string) => {
  const preset = CHIME_PRESETS[chimeId] ?? CHIME_PRESETS['chime-classic']
  const notes = Array.from({ length: Math.floor(9 / preset.step) }, (_, index) => ({
    start: index * preset.step,
    frequency: preset.pitches[index % preset.pitches.length],
    decay: preset.decay,
    gain: 0.3,
  }))

  return renderNotes(notes, 10)
}

export const synthesizeTrackBlob = (trackId: string) => {
  const seed = [...trackId].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7)
  const notes = Array.from({ length: 24 }, (_, index) => ({
    start: index * 0.33,
    frequency: SCALE[(seed + index * ((seed % 5) + 2)) % SCALE.length],
    decay: 0.6,
    gain: 0.25,
  }))

  return renderNotes(notes, 8.2)
}
