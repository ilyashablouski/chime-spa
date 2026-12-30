import { toast } from 'sonner'
import { UPLOAD_PREFIX } from '@/features/audio/services/AudioEngine'
import { useAudioStore, type UploadKind } from '@/features/audio/store/audioStore'
import { putFile } from '@/shared/services/IndexedDbService'

// Returns the audio id of the saved file or null when it was rejected
export const uploadAudioFile = async (file: File, kind: UploadKind) => {
  if (!file.type.startsWith('audio/')) {
    toast.error('Нужен аудиофайл')
    return null
  }

  const fileId = crypto.randomUUID()

  try {
    await putFile(fileId, file)
  } catch {
    toast.error('Не удалось сохранить файл в браузере')
    return null
  }

  const audioId = `${UPLOAD_PREFIX}${fileId}`
  useAudioStore.getState().addUpload({ id: audioId, title: file.name.replace(/\.[^.]+$/, ''), kind })
  toast.success('Файл добавлен')
  return audioId
}
