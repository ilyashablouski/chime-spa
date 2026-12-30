export const getClockTurns = (date: Date) => {
  const seconds = date.getSeconds() + date.getMilliseconds() / 1000
  const minutes = date.getMinutes() + seconds / 60
  const hours = (date.getHours() % 12) + minutes / 60

  return {
    hour: hours / 12,
    minute: minutes / 60,
    second: seconds / 60,
  }
}
