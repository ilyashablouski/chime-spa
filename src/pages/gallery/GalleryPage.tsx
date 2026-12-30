import { useNavigate } from 'react-router'
import { TowerArt } from '@/features/chimes/components/TowerArt'
import { TOWER_CATALOG, type TowerId } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent } from '@/shared/components/ui/card'
import { ROUTES } from '@/shared/constants/routes'

export const GalleryPage = () => {
  const navigate = useNavigate()
  const selectTower = useChimeStore((state) => state.selectTower)

  const handleSelect = (towerId: TowerId) => {
    selectTower(towerId)
    void navigate(ROUTES.CHIMES)
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {TOWER_CATALOG.map((tower) => (
        <Card key={tower.id}>
          <CardContent className="flex flex-1 flex-col items-center gap-3 text-center">
            <TowerArt tower={tower} className="h-56" />
            <h2 className="font-semibold">{tower.title}</h2>
            <p className="text-muted-foreground flex-1 text-sm">{tower.description}</p>
            <Button variant="secondary" onClick={() => handleSelect(tower.id)}>
              Выбрать эти куранты
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
