import { getStore } from '@netlify/blobs'
import type { Config } from '@netlify/functions'
import { handleTreeRequest } from './tree-handler.js'
import { normalizeSharedTreeDocument, type SharedTreeDocument } from './tree-payload.js'

const TREE_STORE_NAME = 'kuranty-tree'
const TREE_STORE_KEY = 'shared-tree'

const readTreeDocument = async (): Promise<SharedTreeDocument | null> => {
  const store = getStore({ name: TREE_STORE_NAME, consistency: 'strong' })
  const stored = await store.get(TREE_STORE_KEY, { type: 'json', consistency: 'strong' })
  return stored ? normalizeSharedTreeDocument(stored) : null
}

const writeTreeDocument = async (document: SharedTreeDocument) => {
  const store = getStore({ name: TREE_STORE_NAME, consistency: 'strong' })
  await store.setJSON(TREE_STORE_KEY, document)
}

export default async (req: Request) => {
  const bodyText = req.method === 'PUT' ? await req.text() : ''
  const result = await handleTreeRequest(req.method, bodyText, {
    read: readTreeDocument,
    write: writeTreeDocument,
  })

  return Response.json(result.body, {
    status: result.status,
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}

export const config: Config = {
  path: '/api/tree',
}
