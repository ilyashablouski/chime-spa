import { ArmAudioButton } from '@/features/audio/components/ArmAudioButton'
import { ChimeScene } from '@/features/chimes/components/ChimeScene'
import { ChangeTimeDialog } from '@/features/countdown/components/ChangeTimeDialog'
import { CountdownTimer } from '@/features/countdown/components/CountdownTimer'
import { NotifyBadge } from '@/features/notifications/components/NotifyBadge'

export const HomeHeroSection = () => (
  <ChimeScene
    className="min-h-80 rounded-2xl border p-4 sm:p-6"
    towerClassName="h-56 sm:h-[95%]"
  >
    <div className="flex flex-col items-start gap-4">
      <h2 className="text-lg font-semibold">До боя курантов</h2>
      <CountdownTimer />
      <NotifyBadge />
      {/* Narrow screens keep the buttons left of the tower */}
      <div className="flex max-w-[55%] flex-col items-start gap-2 sm:max-w-md sm:flex-row sm:flex-wrap">
        <ChangeTimeDialog />
        <ArmAudioButton />
      </div>
    </div>
  </ChimeScene>
)
