import { useRemainingTime } from '@/features/countdown/hooks/useRemainingTime'
import { cn } from '@/shared/lib/utils'
import { padTimeUnit } from '@/shared/utils/time'

type CountdownTimerProps = {
  className?: string
}

const DAYS_FORMS: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'день', few: 'дня' }
const PLURAL_RULES = new Intl.PluralRules('ru-RU')

export const CountdownTimer = ({ className }: CountdownTimerProps) => {
  const { days, hours, minutes, seconds } = useRemainingTime()
  const units = [
    { label: 'часов', value: hours },
    { label: 'минут', value: minutes },
    { label: 'секунд', value: seconds },
  ]

  return (
    <div role="timer" className={cn('text-4xl sm:text-6xl', className)}>
      {days > 0 ? (
        <p className="text-gold mb-1 text-sm font-medium">
          {days} {DAYS_FORMS[PLURAL_RULES.select(days)] ?? 'дней'} и
        </p>
      ) : null}
      <div className="flex font-semibold tabular-nums">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex">
            {index > 0 ? <span>:</span> : null}
            <div className="flex flex-col items-center">
              <span>{padTimeUnit(unit.value)}</span>
              <span className="text-muted-foreground text-[10px] font-normal uppercase sm:text-xs">{unit.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
