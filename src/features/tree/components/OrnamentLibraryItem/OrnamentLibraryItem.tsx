import { X } from 'lucide-react'
import type { PointerEvent } from 'react'
import { TreeOrnament } from '@/features/tree/components/TreeOrnament'
import type { TreeOrnamentItem } from '@/features/tree/types/tree.types'
import { cn } from '@/shared/lib/utils'

type OrnamentLibraryItemProps = {
  ornament: TreeOrnamentItem
  isDragging: boolean
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void
  onDelete: () => void
}

export const OrnamentLibraryItem = ({
  ornament,
  isDragging,
  onPointerDown,
  onDelete,
}: OrnamentLibraryItemProps) => (
  <div className="relative flex flex-col items-center pt-3">
    {ornament.hung ? null : (
      <button
        type="button"
        aria-label="Удалить шарик"
        className="bg-background absolute top-0 right-0 z-10 flex size-5 items-center justify-center rounded-full border border-white/30 text-xs focus-visible:ring-3 focus-visible:ring-ring/50"
        onClick={onDelete}
      >
        <X className="size-3" aria-hidden />
      </button>
    )}
    <button
      type="button"
      aria-label={ornament.hung ? 'Шарик уже на ёлке' : 'Шарик из списка'}
      disabled={ornament.hung}
      className={cn(
        'touch-none rounded-full focus-visible:ring-3 focus-visible:ring-ring/50',
        ornament.hung && 'cursor-default opacity-50',
        isDragging && 'opacity-0',
      )}
      onPointerDown={ornament.hung ? undefined : onPointerDown}
    >
      <TreeOrnament
        photoSrc={ornament.photoSrc}
        bowColor={ornament.bowColor}
        outlineColor={ornament.outlineColor}
      />
    </button>
  </div>
)
