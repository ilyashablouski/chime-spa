const DATE_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export const getNextNewYearDate = (from = new Date()) => new Date(from.getFullYear() + 1, 0, 1)

export const padTimeUnit = (value: number) => String(value).padStart(2, '0')

export const splitRemaining = (remainingMs: number) => {
  const total = Math.ceil(Math.max(0, remainingMs) / 1000)

  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

export const toDateTimeLocalValue = (date: Date) =>
  `${date.getFullYear()}-${padTimeUnit(date.getMonth() + 1)}-${padTimeUnit(date.getDate())}T${padTimeUnit(date.getHours())}:${padTimeUnit(date.getMinutes())}`

export const formatTargetLabel = (iso: string) => DATE_FORMATTER.format(new Date(iso))
