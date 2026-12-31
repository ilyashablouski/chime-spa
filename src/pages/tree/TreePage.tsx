import { OrnamentDeleteDialog } from '@/features/tree/components/OrnamentDeleteDialog'
import { OrnamentLibrary } from '@/features/tree/components/OrnamentLibrary'
import { OrnamentWorkshop } from '@/features/tree/components/OrnamentWorkshop'
import { TreeDecorator } from '@/features/tree/components/TreeDecorator'
import { useTreeDecorator } from '@/features/tree/hooks/useTreeDecorator'

export const TreePage = () => {
  const decorator = useTreeDecorator()

  const handleCropConfirm = () => {
    void decorator.handleCropConfirm()
  }

  const handleDeleteOpenChange = (open: boolean) => {
    if (!open) decorator.handleDeleteCancel()
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <TreeDecorator decorator={decorator} />
      <OrnamentWorkshop
        draft={decorator.draft}
        cropSession={
          decorator.cropState
            ? {
                sourceSrc: decorator.cropState.sourceSrc,
                zoom: decorator.cropState.zoom,
                panX: decorator.cropState.panX,
                panY: decorator.cropState.panY,
                onChange: decorator.handleCropChange,
                onConfirm: handleCropConfirm,
                onCancel: decorator.handleCropCancel,
              }
            : null
        }
        selectedOrnamentId={decorator.selectedOrnamentId}
        librarySlot={
          <OrnamentLibrary
            ornaments={decorator.ornaments}
            draggingOrnamentId={decorator.dragState?.ornamentId ?? null}
            onOrnamentPointerDown={decorator.handleLibraryPointerDown}
            onDeleteRequest={decorator.handleDeleteRequest}
          />
        }
        onPhotoSelect={decorator.handlePhotoSelect}
        onColorChange={decorator.handleDraftColorChange}
        onPreviewPointerDown={decorator.handleDraftPointerDown}
        onRemoveSelected={decorator.handleRemoveSelected}
      />
      <OrnamentDeleteDialog
        open={Boolean(decorator.pendingDeleteId)}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={decorator.handleDeleteConfirm}
      />
    </div>
  )
}
