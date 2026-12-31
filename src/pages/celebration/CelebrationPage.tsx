import { House } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { AudioEngine } from '@/features/audio/services/AudioEngine'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { SnowmanDecor } from '@/features/decorations/components/SnowmanDecor'
import { ConfettiCannons } from '@/features/chimes/components/ConfettiCannons'
import { PlaylistPlayerBar } from '@/features/playlist/components/PlaylistPlayerBar'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { playPlaylistFromStart } from '@/features/playlist/utils/playlistPlayer'
import { DecoratedTree } from '@/features/tree/components/DecoratedTree'
import { CelebrationCatVideo } from '@/pages/celebration/components/CelebrationCatVideo'
import { Button } from '@/shared/components/ui/button'
import { ROUTES } from '@/shared/constants/routes'

const startCelebrationPlayback = async (notifyOnError: boolean) => {
  if (usePlaylistStore.getState().isPlaying) return true
  if (!useAudioStore.getState().audioArmed) return false

  await AudioEngine.arm().catch(() => undefined)
  return playPlaylistFromStart(notifyOnError)
}

export const CelebrationPage = () => {
  useEffect(() => {
    let cancelled = false

    const handleGesture = () => {
      void startCelebrationPlayback(true)
    }

    void startCelebrationPlayback(false).then((started) => {
      if (cancelled || started || !useAudioStore.getState().audioArmed) return
      toast('Нажмите, чтобы включить звук')
      window.addEventListener('pointerdown', handleGesture, { once: true })
    })

    return () => {
      cancelled = true
      window.removeEventListener('pointerdown', handleGesture)
    }
  }, [])

  return (
    <ChimeScene
      fireworks
      className="flex min-h-svh flex-col items-center p-4 pt-20 pb-64 sm:justify-center sm:pt-4 sm:pb-4"
      towerClassName="h-[99%]"
      snowmanSlot={<SnowmanDecor className="h-32 sm:h-44 lg:h-56" />}
      leftSlot={<DecoratedTree className="h-full" />}
    >
      <ConfettiCannons />
      <div className="flex w-full flex-col items-center gap-5">
        <h1 className="pt-10 text-center text-4xl font-bold sm:pt-0 sm:text-7xl">
          С Новым <span className="text-red-500">годом!</span>
        </h1>
        <p className="text-muted-foreground text-center">Пусть всё загаданное сбудется</p>
        <CelebrationCatVideo />
        <div className="w-full max-w-sm">
          <PlaylistPlayerBar />
        </div>
        <Button asChild size="lg">
          <Link to={ROUTES.HOME}>
            <House />
            Вернуться на главную
          </Link>
        </Button>
      </div>
    </ChimeScene>
  )
}
