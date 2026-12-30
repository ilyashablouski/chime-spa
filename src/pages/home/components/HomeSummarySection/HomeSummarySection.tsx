import { ChevronRight, Music } from 'lucide-react'
import { Link } from 'react-router'
import { useAudioStore } from '@/features/audio/store/audioStore'
import { ChimeModePicker } from '@/features/chimes/components/ChimeModePicker'
import { TowerArt } from '@/features/chimes/components/TowerArt'
import { getTower } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { usePlaylistStore } from '@/features/playlist/store/playlistStore'
import { findActivePlaylist } from '@/features/playlist/utils/playlistPlayer'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { ROUTES } from '@/shared/constants/routes'

export const HomeSummarySection = () => {
  const towerId = useChimeStore((state) => state.towerId)
  const playlistId = usePlaylistStore((state) => state.playlistId)
  const uploads = useAudioStore((state) => state.uploads)
  const tower = getTower(towerId)
  const playlist = findActivePlaylist(playlistId, uploads)

  const cards = [
    {
      title: 'Куранты',
      content: (
        <>
          <div className="flex items-center gap-3">
            <TowerArt tower={tower} className="h-20 shrink-0" />
            <div>
              <p className="text-sm font-medium">{tower.title}</p>
              <p className="text-muted-foreground text-xs">{tower.subtitle}</p>
            </div>
          </div>
          <Button asChild variant="secondary">
            <Link to={ROUTES.CHIMES}>
              Выбрать другие
              <ChevronRight />
            </Link>
          </Button>
        </>
      ),
    },
    { title: 'Когда слушать бой', content: <ChimeModePicker /> },
    {
      title: 'Что воспроизвести после',
      content: (
        <>
          <div className="bg-muted flex items-center gap-3 rounded-xl p-3">
            <Music className="text-primary size-8 shrink-0" />
            <div>
              <p className="text-sm font-medium">{playlist.title}</p>
              <p className="text-muted-foreground text-xs">Треков: {playlist.tracks.length}</p>
            </div>
          </div>
          <Button asChild variant="secondary">
            <Link to={ROUTES.PLAYLIST}>
              Выбрать плейлист
              <ChevronRight />
            </Link>
          </Button>
        </>
      ),
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader>
            <CardTitle>{card.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-3">{card.content}</CardContent>
        </Card>
      ))}
    </div>
  )
}
