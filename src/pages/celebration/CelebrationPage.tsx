import { House } from 'lucide-react'
import { Link } from 'react-router'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { PlaylistPlayerBar } from '@/features/playlist/components/PlaylistPlayerBar'
import { Button } from '@/shared/components/ui/button'
import { ROUTES } from '@/shared/constants/routes'

export const CelebrationPage = () => (
  <ChimeScene
    fireworks
    className="flex min-h-svh flex-col items-center gap-5 p-4 pb-64 sm:justify-center sm:pb-4"
    towerClassName="h-52 sm:h-[58%]"
  >
    <h1 className="pt-10 text-center text-4xl font-bold sm:pt-0 sm:text-6xl">
      С Новым <span className="text-gold">годом!</span>
    </h1>
    <p className="text-muted-foreground text-center">Пусть всё загаданное сбудется</p>
    <div className="w-full max-w-md">
      <PlaylistPlayerBar />
    </div>
    <Button asChild size="lg">
      <Link to={ROUTES.HOME}>
        <House />
        Вернуться на главную
      </Link>
    </Button>
  </ChimeScene>
)
