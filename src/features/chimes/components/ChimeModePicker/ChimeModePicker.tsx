import { Clock, Sparkles } from 'lucide-react'
import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { cn } from '@/shared/lib/utils'

const MODES = [
  { id: 'last-seconds', label: 'Последние секунды старого года', Icon: Clock },
  { id: 'first-seconds', label: 'Первые секунды нового года', Icon: Sparkles },
] as const

export const ChimeModePicker = () => {
  const chimeMode = useChimeStore((state) => state.chimeMode)
  const setChimeMode = useChimeStore((state) => state.setChimeMode)

  return (
    <div className="grid grid-cols-2 gap-3">
      {MODES.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={chimeMode === id}
          className={cn(
            'bg-muted flex flex-col items-center gap-2 rounded-xl border p-3 text-center text-xs transition-colors',
            chimeMode === id && 'border-primary bg-accent',
          )}
          onClick={() => setChimeMode(id)}
        >
          <Icon className="size-6" />
          {label}
        </button>
      ))}
    </div>
  )
}
