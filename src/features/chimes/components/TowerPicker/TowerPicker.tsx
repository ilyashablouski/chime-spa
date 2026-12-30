import { Check } from 'lucide-react'
import { TowerArt } from '@/features/chimes/components/TowerArt'
import { TOWER_CATALOG } from '@/features/chimes/consts/CHIMES_CATALOG'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

export const TowerPicker = () => {
  const towerId = useChimeStore((state) => state.towerId)
  const selectTower = useChimeStore((state) => state.selectTower)

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {TOWER_CATALOG.map((tower) => {
        const isSelected = tower.id === towerId

        return (
          <button
            key={tower.id}
            type="button"
            aria-pressed={isSelected}
            className={cn('bg-card relative rounded-xl border p-3 text-left transition-colors', isSelected && 'border-primary bg-accent')}
            onClick={() => selectTower(tower.id)}
          >
            {isSelected ? <Check className="text-primary absolute top-2 right-2 size-5" /> : null}
            <TowerArt tower={tower} className="mx-auto h-40" />
            <p className="mt-2 text-sm font-medium">{tower.title}</p>
            <p className="text-muted-foreground text-xs">{tower.subtitle}</p>
          </button>
        )
      })}
    </div>
  )
}
