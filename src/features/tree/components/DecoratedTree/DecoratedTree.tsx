import { type PointerEvent, type Ref } from 'react'
import treeSrc from '@/assets/images/tree.avif'
import { TreeOrnament } from '@/features/tree/components/TreeOrnament'
import { TREE_IMAGE_HEIGHT, TREE_IMAGE_WIDTH } from '@/features/tree/consts/TREE_CONSTANTS'
import { useTreeStore } from '@/features/tree/store/treeStore'
import { cn } from '@/shared/lib/utils'

type DecoratedTreeProps = {
  className?: string
  treeRef?: Ref<HTMLDivElement>
  hiddenOrnamentId?: string | null
  onOrnamentPointerDown?: (ornamentId: string, event: PointerEvent<HTMLButtonElement>) => void
}

export const DecoratedTree = ({
  className,
  treeRef,
  hiddenOrnamentId,
  onOrnamentPointerDown,
}: DecoratedTreeProps) => {
  const ornaments = useTreeStore((state) => state.ornaments)
  const interactive = Boolean(onOrnamentPointerDown)

  return (
    <div ref={treeRef} className={cn('relative inline-block h-full max-w-full', className)}>
      <img
        src={treeSrc}
        alt="Новогодняя ёлка"
        width={TREE_IMAGE_WIDTH}
        height={TREE_IMAGE_HEIGHT}
        draggable={false}
        className="h-full w-auto max-w-full object-contain"
      />
      {ornaments
        .filter((ornament) => ornament.hung)
        .map((ornament) => {
          const hidden = ornament.id === hiddenOrnamentId
          const ornamentStyle = {
            left: `${ornament.posX}%`,
            top: `${ornament.posY}%`,
          }

          if (!interactive) {
            return (
              <div
                key={ornament.id}
                className="pointer-events-none absolute -translate-x-1/2"
                style={ornamentStyle}
              >
                <TreeOrnament
                  photoSrc={ornament.photoSrc}
                  bowColor={ornament.bowColor}
                  outlineColor={ornament.outlineColor}
                />
              </div>
            )
          }

          return (
            <button
              key={ornament.id}
              type="button"
              aria-label="Шарик на ёлке"
              className={cn(
                'absolute -translate-x-1/2 touch-none rounded-full focus-visible:ring-3 focus-visible:ring-ring/50',
                hidden && 'opacity-0',
              )}
              style={ornamentStyle}
              onPointerDown={(event) => onOrnamentPointerDown?.(ornament.id, event)}
            >
              <TreeOrnament
                photoSrc={ornament.photoSrc}
                bowColor={ornament.bowColor}
                outlineColor={ornament.outlineColor}
              />
            </button>
          )
        })}
    </div>
  )
}
