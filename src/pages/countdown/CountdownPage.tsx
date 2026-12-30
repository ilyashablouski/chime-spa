import { ArmAudioButton } from '@/features/audio/components/ArmAudioButton'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { ChangeTimeDialog } from '@/features/countdown/components/ChangeTimeDialog'
import { CountdownTimer } from '@/features/countdown/components/CountdownTimer'
import { DemoCountdownButton } from '@/features/countdown/components/DemoCountdownButton'
import { useCountdownStore, selectEffectiveTarget } from '@/features/countdown/store/countdownStore'
import { NotifyBadge } from '@/features/notifications/components/NotifyBadge'
import { formatTargetLabel } from '@/shared/utils/time'

export const CountdownPage = () => {
  const targetAt = useCountdownStore(selectEffectiveTarget)

  return (
    <ChimeScene
      className="min-h-[34rem] rounded-2xl border p-4 pb-60 sm:p-6 sm:pb-6"
      towerClassName="h-52 sm:h-[78%]"
    >
      <div className="flex flex-col items-start gap-5">
        <p className="text-muted-foreground text-sm">Бой: {formatTargetLabel(targetAt)}</p>
        <CountdownTimer className="sm:text-7xl" />
        <NotifyBadge />
        <div className="flex flex-wrap gap-2 sm:max-w-md">
          <ChangeTimeDialog />
          <DemoCountdownButton />
          <ArmAudioButton />
        </div>
      </div>
    </ChimeScene>
  )
}
