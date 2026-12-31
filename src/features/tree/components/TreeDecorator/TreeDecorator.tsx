import { FallingSnow, TREE_SNOW_SCENE_ID } from '@/features/chimes/components/FallingSnow'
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
    <div className="bg-card relative flex min-h-[34rem] items-end justify-center overflow-hidden rounded-xl p-4 ring-1 ring-foreground/10 sm:min-h-[42rem]">
      <FallingSnow sceneId={TREE_SNOW_SCENE_ID} />
      <DecoratedTree
        treeRef={treeRef}
        className="z-10 h-[32rem] sm:h-[40rem]"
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
          <TreeOrnament photoSrc={dragState.photoSrc} size={dragState.size} />
        </div>
      ) : null}
    </div>
  )
}
