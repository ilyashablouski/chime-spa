import { DecoratedTree } from '@/features/tree/components/DecoratedTree'
import { TreeOrnament } from '@/features/tree/components/TreeOrnament'
import type { useTreeDecorator } from '@/features/tree/hooks/useTreeDecorator'

type TreeDecoratorModel = ReturnType<typeof useTreeDecorator>

type TreeDecoratorProps = {
  decorator: TreeDecoratorModel
}

export const TreeDecorator = ({ decorator }: TreeDecoratorProps) => {
  const { treeRef, dragState, handleOrnamentPointerDown } = decorator

  return (
    <div className="bg-card relative flex min-h-[28rem] items-end justify-center overflow-hidden rounded-xl p-4 ring-1 ring-foreground/10">
      <DecoratedTree
        treeRef={treeRef}
        className="h-[26rem] sm:h-[32rem]"
        hiddenOrnamentId={dragState?.kind === 'hung' ? dragState.ornamentId : null}
        onOrnamentPointerDown={handleOrnamentPointerDown}
      />
      {dragState ? (
        <div
          className="pointer-events-none fixed z-50"
          style={{
            left: dragState.clientX - dragState.grabOffsetX,
            top: dragState.clientY - dragState.grabOffsetY,
          }}
        >
          <TreeOrnament
            photoSrc={dragState.photoSrc}
            bowColor={dragState.bowColor}
            outlineColor={dragState.outlineColor}
          />
        </div>
      ) : null}
    </div>
  )
}
