import { cn } from '@/shared/lib/utils'

type TreeOrnamentProps = {
  photoSrc: string
  bowColor: string
  outlineColor: string
  className?: string
}

export const TreeOrnament = ({ photoSrc, bowColor, outlineColor, className }: TreeOrnamentProps) => (
  <div className={cn('flex w-12 flex-col items-center sm:w-14', className)}>
    <span className="h-5 w-px relative translate-y-2" style={{ backgroundColor: bowColor }} />
    <svg viewBox="0 0 40 22" aria-hidden className="h-4 w-8">
      <path
        d="M20 12c-3.2-6.8-12.4-8.6-15.2-4.2C2.2 11.6 7.4 16 14.6 14.4 17 13.9 18.8 13 20 12Zm0 0c3.2-6.8 12.4-8.6 15.2-4.2C37.8 11.6 32.6 16 25.4 14.4 23 13.9 21.2 13 20 12Z"
        fill={bowColor}
      />
      <circle cx="20" cy="12.4" r="2.4" fill={bowColor} />
      <path d="M18.4 14.2 16 21.2h3.1L20 16.4l.9 4.8H24L21.6 14.2Z" fill={bowColor} />
    </svg>
    <div
      className="size-10 overflow-hidden rounded-full sm:size-12"
      style={{ boxShadow: `0 0 0 2px ${outlineColor}` }}
    >
      <img src={photoSrc} alt="" width={48} height={48} draggable={false} className="size-full object-cover" />
    </div>
  </div>
)
