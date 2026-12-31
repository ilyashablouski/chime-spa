export type TreeOrnamentItem = {
  id: string
  photoSrc: string
  size: number
  hung: boolean
  posX: number
  posY: number
}

export type TreeOrnamentDraft = {
  photoSrc: string | null
  size: number
}

export type TreeDocument = {
  revision: number
  ornaments: TreeOrnamentItem[]
}

export type TreeWriteParams = {
  revision: number
  ornaments: TreeOrnamentItem[]
}
