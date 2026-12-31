export type SnowflakeFlake = {
  posX: number
  posY: number
  radius: number
  speed: number
  wind: number
}

export const SNOW_COLOR = '#e8eefc'
export const SNOWFLAKE_COUNT = 99
export const SNOW_SPEED: [number, number] = [0.25, 0.8]
export const SNOW_WIND: [number, number] = [-0.3, 0.4]
export const SNOW_RADIUS: [number, number] = [0.6, 2.2]

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

export const createSnowflake = (width: number, height: number): SnowflakeFlake => ({
  posX: randomBetween(0, width),
  posY: randomBetween(0, height),
  radius: randomBetween(SNOW_RADIUS[0], SNOW_RADIUS[1]),
  speed: randomBetween(SNOW_SPEED[0], SNOW_SPEED[1]),
  wind: randomBetween(SNOW_WIND[0], SNOW_WIND[1]),
})

export const createSnowfall = (width: number, height: number) =>
  Array.from({ length: SNOWFLAKE_COUNT }, () => createSnowflake(width, height))

export const cloneSnowfall = (flakes: SnowflakeFlake[]) => flakes.map((flake) => ({ ...flake }))

export const scaleSnowfall = (flakes: SnowflakeFlake[], scaleX: number, scaleY: number) => {
  for (const flake of flakes) {
    flake.posX *= scaleX
    flake.posY *= scaleY
  }
}

export type SnowSession = {
  flakes: SnowflakeFlake[]
  width: number
  height: number
}

const snowSessions = new Map<string, SnowSession>()

export const readSnowSession = (sceneId: string) => {
  const session = snowSessions.get(sceneId)
  if (!session) return null

  return {
    flakes: cloneSnowfall(session.flakes),
    width: session.width,
    height: session.height,
  }
}

export const writeSnowSession = (sceneId: string, session: SnowSession) => {
  if (session.flakes.length === 0 || session.width === 0 || session.height === 0) return

  snowSessions.set(sceneId, {
    flakes: cloneSnowfall(session.flakes),
    width: session.width,
    height: session.height,
  })
}

export const updateSnowflake = (
  flake: SnowflakeFlake,
  width: number,
  height: number,
  frames: number,
) => {
  flake.posX += flake.wind * frames
  flake.posY += flake.speed * frames

  if (flake.posX > width + flake.radius) flake.posX = -flake.radius
  if (flake.posX < -flake.radius) flake.posX = width + flake.radius

  if (flake.posY > height + flake.radius) {
    flake.posY = -flake.radius
    flake.posX = randomBetween(0, width)
  }
}

export const drawSnowfall = (
  context: CanvasRenderingContext2D,
  flakes: SnowflakeFlake[],
  width: number,
  height: number,
) => {
  context.clearRect(0, 0, width, height)
  context.fillStyle = SNOW_COLOR
  context.beginPath()

  for (const flake of flakes) {
    context.moveTo(flake.posX, flake.posY)
    context.arc(flake.posX, flake.posY, flake.radius, 0, Math.PI * 2)
  }

  context.fill()
}
