export const COUNTDOWN_CONSTANTS = {
  TICK_MS: 250,
  DEMO_MS: 15_000,
  LAST_SECONDS_LEAD_MS: 10_000,
  // A target older than this is treated as already missed
  STALE_MS: 30_000,
  NOTIFY_DEFAULT: 5,
  NOTIFY_MIN: 1,
  NOTIFY_MAX: 180,
} as const
