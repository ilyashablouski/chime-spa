import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { COUNTDOWN_CONSTANTS } from '@/features/countdown/consts/COUNTDOWN_CONSTANTS'
import { STORAGE_KEYS } from '@/shared/constants/STORAGE_KEYS'
import { getNextNewYearDate } from '@/shared/utils/time'

export type CountdownPhase = 'waiting' | 'chiming' | 'playlist' | 'celebration'

type CountdownState = {
  targetAt: string
  // Demo countdown never overwrites the saved target
  demoTargetAt: string | null
  notifyMinutes: number
  phase: CountdownPhase
  notifiedKey: string | null
  startedKey: string | null
  setTargetAt: (targetAt: string) => void
  startDemo: () => void
  setNotifyMinutes: (minutes: number) => void
  setPhase: (phase: CountdownPhase) => void
  markNotified: (key: string) => void
  markStarted: (key: string) => void
  finishCycle: () => void
  resetCountdown: () => void
}

const IDLE = { demoTargetAt: null, phase: 'waiting' as CountdownPhase, notifiedKey: null, startedKey: null }

const clampMinutes = (minutes: number) =>
  Math.min(COUNTDOWN_CONSTANTS.NOTIFY_MAX, Math.max(COUNTDOWN_CONSTANTS.NOTIFY_MIN, Math.round(minutes)))

export const useCountdownStore = create<CountdownState>()(
  persist(
    (set) => ({
      ...IDLE,
      targetAt: getNextNewYearDate().toISOString(),
      notifyMinutes: COUNTDOWN_CONSTANTS.NOTIFY_DEFAULT,
      setTargetAt: (targetAt) => set({ ...IDLE, targetAt }),
      startDemo: () => set({ ...IDLE, demoTargetAt: new Date(Date.now() + COUNTDOWN_CONSTANTS.DEMO_MS).toISOString() }),
      setNotifyMinutes: (minutes) => set({ notifyMinutes: clampMinutes(minutes), notifiedKey: null }),
      setPhase: (phase) => set({ phase }),
      markNotified: (notifiedKey) => set({ notifiedKey }),
      markStarted: (startedKey) => set({ startedKey, phase: 'chiming' }),
      // Keeps a future custom target, otherwise moves to the next New Year
      finishCycle: () =>
        set((state) => ({
          ...IDLE,
          targetAt:
            new Date(state.targetAt).getTime() > Date.now() ? state.targetAt : getNextNewYearDate().toISOString(),
        })),
      resetCountdown: () =>
        set({ ...IDLE, targetAt: getNextNewYearDate().toISOString(), notifyMinutes: COUNTDOWN_CONSTANTS.NOTIFY_DEFAULT }),
    }),
    {
      name: STORAGE_KEYS.COUNTDOWN,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ targetAt: state.targetAt, notifyMinutes: state.notifyMinutes }),
    },
  ),
)

export const selectEffectiveTarget = (state: CountdownState) => state.demoTargetAt ?? state.targetAt
