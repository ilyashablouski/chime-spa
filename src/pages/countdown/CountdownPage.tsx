import { ArmAudioButton } from '@/features/audio/components/ArmAudioButton'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { FaceClock } from '@/features/chimes/components/FaceClock'
import { SnowmanDecor } from '@/features/decorations/components/SnowmanDecor'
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
      faceClockSlot={<FaceClock className="mr-30 hidden xl:block" />}
      snowmanSlot={<SnowmanDecor />}
      className="min-h-[38rem] rounded-2xl border p-4 pb-8 md:min-h-[34rem] md:p-6 md:pb-6"
      towerClassName="h-80 right-2 md:h-[56%] lg:h-[96%] xl:right-auto xl:left-1/2 xl:-translate-x-[6.5rem]"
    >
      <div className="relative z-10 flex flex-col items-start gap-5 md:max-w-[calc(100%-12rem)] lg:max-w-[calc(100%-28rem)] xl:max-w-[calc(100%-44rem)]">
        <p className="text-muted-foreground text-sm">Бой: {formatTargetLabel(targetAt)}</p>
        <CountdownTimer className="md:text-5xl lg:text-7xl" />
        <NotifyBadge />
        <div className="flex flex-wrap gap-2">
          <ChangeTimeDialog />
          <DemoCountdownButton />
          <ArmAudioButton />
        </div>
        <FaceClock className="size-32 md:hidden" />
      </div>
    </ChimeScene>
  )
}
