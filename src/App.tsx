import { Outlet } from 'react-router'
import { useAudioRuntime } from '@/features/audio/hooks/useAudioRuntime'
import { useCountdownRuntime } from '@/features/countdown/hooks/useCountdownRuntime'
import { Toaster } from '@/shared/components/ui/sonner'

// Root route: the countdown keeps running on every screen
export const App = () => {
  useAudioRuntime()
  useCountdownRuntime()

  return (
    <>
      <Outlet />
      <Toaster position="top-center" />
    </>
  )
}
