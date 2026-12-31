import ballSrc from '@/assets/images/ball.avif'
import {
  BALL_IMAGE_HEIGHT,
  BALL_IMAGE_WIDTH,
  BALL_PHOTO_LEFT_PERCENT,
  BALL_PHOTO_TOP_PERCENT,
  BALL_PHOTO_WIDTH_PERCENT,
  DEFAULT_ORNAMENT_SIZE,
} from '@/features/tree/consts/TREE_CONSTANTS'
import { cn } from '@/shared/lib/utils'

type TreeOrnamentProps = {
  photoSrc: string
  size?: number
  className?: string
}

export const TreeOrnament = ({ photoSrc, size = DEFAULT_ORNAMENT_SIZE, className }: TreeOrnamentProps) => (
  <div
    className={cn('relative', className)}
    style={{ width: size, height: (size * BALL_IMAGE_HEIGHT) / BALL_IMAGE_WIDTH }}
  >
    <div
      className="absolute overflow-hidden rounded-full"
      style={{
        left: `${BALL_PHOTO_LEFT_PERCENT}%`,
        top: `${BALL_PHOTO_TOP_PERCENT}%`,
        width: `${BALL_PHOTO_WIDTH_PERCENT}%`,
        aspectRatio: '1 / 1',
      }}
    >
      <img src={photoSrc} alt="" draggable={false} className="pointer-events-none size-full object-cover" />
    </div>
    <img
      src={ballSrc}
      alt=""
      width={BALL_IMAGE_WIDTH}
      height={BALL_IMAGE_HEIGHT}
      draggable={false}
      className="pointer-events-none relative z-10 size-full"
    />
  </div>
)
