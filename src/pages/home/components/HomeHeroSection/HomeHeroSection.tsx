import { ArmAudioButton } from '@/features/audio/components/ArmAudioButton'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { FaceClock } from '@/features/chimes/components/FaceClock'
import { SnowmanDecor } from '@/features/decorations/components/SnowmanDecor'
import { ChangeTimeDialog } from '@/features/countdown/components/ChangeTimeDialog'
import { CountdownTimer } from '@/features/countdown/components/CountdownTimer'
import { NotifyBadge } from '@/features/notifications/components/NotifyBadge'

export const HomeHeroSection = () => (
  <ChimeScene
    faceClockSlot={<FaceClock className="mr-30 hidden lg:block" />}
    snowmanSlot={<SnowmanDecor />}
    className="min-h-96 rounded-2xl border p-4 md:min-h-96 md:p-6"
    towerClassName="h-72 right-2 md:h-full xl:right-auto xl:left-1/2 xl:-translate-x-[6.5rem]"
  >
    <div className="relative z-10 flex flex-col items-start gap-4 md:max-w-[calc(100%-13rem)] lg:max-w-[calc(100%-36rem)] xl:max-w-[calc(100%-42rem)]">
      <h2 className="text-lg font-semibold">До боя курантов</h2>
      <CountdownTimer className="md:text-5xl lg:text-6xl" />
      <NotifyBadge />
      {/* Narrow screens keep the buttons left of the tower */}
      <div className="flex max-w-[48%] flex-col items-start gap-2 md:max-w-full md:flex-row md:flex-wrap">
        <ChangeTimeDialog />
        <ArmAudioButton />
      </div>
    </div>
  </ChimeScene>
)
