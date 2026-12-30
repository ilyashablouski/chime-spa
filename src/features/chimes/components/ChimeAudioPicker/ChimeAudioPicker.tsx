import { Play, Square } from 'lucide-react'
import { UploadButton } from '@/features/audio/components/UploadButton'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { uploadAudioFile } from '@/features/audio/utils/uploadAudioFile'
import { BUILTIN_CHIMES } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { previewChime } from '@/features/chimes/utils/previewChime'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { Button } from '@/shared/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'

export const ChimeAudioPicker = () => {
  const chimeId = useChimeStore((state) => state.chimeId)
  const setChimeId = useChimeStore((state) => state.setChimeId)
  const uploads = useAudioStore((state) => state.uploads)
  const isChiming = useCountdownStore((state) => state.phase === 'chiming')

  const options = [...BUILTIN_CHIMES, ...uploads.filter((item) => item.kind === 'chime')]
  const selectedId = options.some((option) => option.id === chimeId) ? chimeId : ''

  const handleUpload = async (file: File) => {
    const uploadedId = await uploadAudioFile(file, 'chime')
    if (uploadedId) setChimeId(uploadedId)
  }

  return (
    <div className="flex flex-col gap-3">
      <Select value={selectedId} onValueChange={setChimeId}>
        <SelectTrigger className="w-full" aria-label="Звук боя">
          <SelectValue placeholder="Выберите бой" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              {option.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex flex-wrap gap-2">
        <Button disabled={isChiming || !selectedId} onClick={() => void previewChime(selectedId)}>
          <Play />
          Прослушать бой
        </Button>
        <Button variant="ghost" disabled={isChiming} onClick={() => AudioEngine.stop()}>
          <Square />
          Стоп
        </Button>
        <UploadButton label="Загрузить свой" onSelect={(file) => void handleUpload(file)} />
      </div>
    </div>
  )
}
