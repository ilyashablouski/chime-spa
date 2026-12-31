const clampPercent = (value: number) => Math.min(100, Math.max(0, value))

export const getTreePercentPosition = (clientX: number, clientY: number, bounds: DOMRect) => {
  if (bounds.width === 0 || bounds.height === 0) return null

  const posX = ((clientX - bounds.left) / bounds.width) * 100
  const posY = ((clientY - bounds.top) / bounds.height) * 100
  const isInside = posX >= 0 && posX <= 100 && posY >= 0 && posY <= 100

  if (!isInside) return null

  return {
    posX: clampPercent(posX),
    posY: clampPercent(posY),
  }
}
