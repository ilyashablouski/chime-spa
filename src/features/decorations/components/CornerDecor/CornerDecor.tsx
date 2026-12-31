import leftBottomCornerSrc from '@/assets/images/decorations/left-bottom-corner.avif'

const CORNER_IMAGE_SIZE = 700

// Fixed holiday spray in the bottom-left corner of every screen
export const CornerDecor = () => (
  <img
    src={leftBottomCornerSrc}
    alt=""
    width={CORNER_IMAGE_SIZE}
    height={CORNER_IMAGE_SIZE}
    aria-hidden
    className="pointer-events-none fixed bottom-0 -left-5 z-40 w-24 select-none md:-bottom-3 md:w-70"
  />
)
