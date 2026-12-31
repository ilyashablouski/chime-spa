import snowmanSrc from '@/assets/images/decorations/snowman.avif'
import { cn } from '@/shared/lib/utils'

const SNOWMAN_IMAGE_SIZE = 500

type SnowmanDecorProps = {
  className?: string
}

// Decorative snowman that stands beside the clock or tower
export const SnowmanDecor = ({ className }: SnowmanDecorProps) => (
  <img
    src={snowmanSrc}
    alt=""
    width={SNOWMAN_IMAGE_SIZE}
    height={SNOWMAN_IMAGE_SIZE}
    aria-hidden
    className={cn(
      'pointer-events-none relative z-[2] aspect-square h-28 w-auto max-w-none shrink-0 object-contain select-none md:h-36 lg:h-44',
      className,
    )}
  />
)
