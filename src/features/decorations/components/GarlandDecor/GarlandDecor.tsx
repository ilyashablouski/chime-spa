import garlandSrc from '@/assets/images/decorations/garland-top.avif'

const GARLAND_IMAGE_WIDTH = 1197
const GARLAND_IMAGE_HEIGHT = 336

// Colorful hanging garland centered at the top of every screen
export const GarlandDecor = () => (
  <img
    src={garlandSrc}
    alt=""
    width={GARLAND_IMAGE_WIDTH}
    height={GARLAND_IMAGE_HEIGHT}
    aria-hidden
    className="pointer-events-none fixed -top-5  left-1/2 z-40 w-56 -translate-x-1/2 select-none sm:w-80 md:w-[20rem]"
  />
)
