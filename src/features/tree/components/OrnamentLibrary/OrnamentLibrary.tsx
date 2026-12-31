import type { PointerEvent } from 'react'
import { OrnamentLibraryItem } from '@/features/tree/components/OrnamentLibraryItem'
import type { TreeOrnamentItem } from '@/features/tree/types/tree.types'

type OrnamentLibraryProps = {
  ornaments: TreeOrnamentItem[]
  draggingOrnamentId: string | null
  onOrnamentPointerDown: (ornamentId: string, event: PointerEvent<HTMLButtonElement>) => void
  onDeleteRequest: (ornamentId: string) => void
}

export const OrnamentLibrary = ({
  ornaments,
  draggingOrnamentId,
  onOrnamentPointerDown,
  onDeleteRequest,
}: OrnamentLibraryProps) => {
  if (ornaments.length === 0) return null

  return (
    <div className="flex flex-col gap-2">
      <p className="text-muted-foreground text-sm">Созданные шарики</p>
      <div className="flex flex-wrap gap-3">
        {ornaments.map((ornament) => (
          <OrnamentLibraryItem
            key={ornament.id}
            ornament={ornament}
            isDragging={draggingOrnamentId === ornament.id}
            onPointerDown={(event) => onOrnamentPointerDown(ornament.id, event)}
            onDelete={() => onDeleteRequest(ornament.id)}
          />
        ))}
      </div>
    </div>
  )
}
