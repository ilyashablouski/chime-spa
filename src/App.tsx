import { Outlet } from 'react-router'
import { useAudioRuntime } from '@/features/audio/hooks/useAudioRuntime'
import { useCountdownRuntime } from '@/features/countdown/hooks/useCountdownRuntime'
import { useTreeSync } from '@/features/tree/hooks/useTreeSync'
import { CornerDecor } from '@/features/decorations/components/CornerDecor'
import { GarlandDecor } from '@/features/decorations/components/GarlandDecor'
import { Toaster } from '@/shared/components/ui/sonner'

// Root route: the countdown keeps running on every screen
export const App = () => {
  useAudioRuntime()
  useCountdownRuntime()
  useTreeSync()

  return (
    <>
      <Outlet />
      <GarlandDecor />
      <CornerDecor />
      <Toaster position="top-center" />
    </>
  )
}
