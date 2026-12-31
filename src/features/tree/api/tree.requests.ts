import type { TreeDocument, TreeWriteParams } from '@/features/tree/types/tree.types'

const TREE_API_PATH = '/api/tree'

const readTreeResponse = async (response: Response): Promise<TreeDocument> => {
  const payload = (await response.json()) as TreeDocument
  if (!Array.isArray(payload.ornaments) || typeof payload.revision !== 'number') {
    throw new Error('tree-response')
  }
  return payload
}

export const getTreeDataReq = async (): Promise<TreeDocument> => {
  const response = await fetch(TREE_API_PATH, { cache: 'no-store' })
  if (!response.ok) throw new Error('tree-load')
  return readTreeResponse(response)
}

export const putTreeDataReq = async (params: TreeWriteParams): Promise<TreeDocument> => {
  const response = await fetch(TREE_API_PATH, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })

  if (response.status === 409) {
    const conflict = await readTreeResponse(response)
    const error = new Error('tree-conflict') as Error & { document: TreeDocument }
    error.document = conflict
    throw error
  }

  if (!response.ok) throw new Error('tree-save')
  return readTreeResponse(response)
}

export const isTreeConflictError = (
  error: unknown,
): error is Error & { document: TreeDocument } =>
  error instanceof Error && error.message === 'tree-conflict' && 'document' in error
