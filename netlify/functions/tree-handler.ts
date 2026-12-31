import {
  createEmptyTreeDocument,
  MAX_TREE_BODY_BYTES,
  normalizeSharedTreeDocument,
  parseTreeWriteBody,
  type SharedTreeDocument,
} from './tree-payload.js'

export type TreeStorage = {
  read: () => Promise<SharedTreeDocument | null>
  write: (document: SharedTreeDocument) => Promise<void>
}

type TreeHandlerResult = {
  status: number
  body: SharedTreeDocument | { error: string }
}

const jsonError = (status: number, error: string): TreeHandlerResult => ({
  status,
  body: { error },
})

export const handleTreeRequest = async (
  method: string,
  bodyText: string,
  storage: TreeStorage,
): Promise<TreeHandlerResult> => {
  if (method === 'GET') {
    const stored = await storage.read()
    return {
      status: 200,
      body: stored ? normalizeSharedTreeDocument(stored) : createEmptyTreeDocument(),
    }
  }

  if (method !== 'PUT') {
    return jsonError(405, 'Метод не поддерживается')
  }

  if (bodyText.length > MAX_TREE_BODY_BYTES) {
    return jsonError(413, 'Слишком большой запрос')
  }

  let parsedBody: unknown
  try {
    parsedBody = JSON.parse(bodyText) as unknown
  } catch {
    return jsonError(400, 'Некорректный JSON')
  }

  const nextTree = parseTreeWriteBody(parsedBody)
  if (!nextTree) {
    return jsonError(400, 'Некорректные данные ёлки')
  }

  const current = normalizeSharedTreeDocument((await storage.read()) ?? createEmptyTreeDocument())
  if (nextTree.revision !== current.revision) {
    return {
      status: 409,
      body: current,
    }
  }

  const saved: SharedTreeDocument = {
    revision: current.revision + 1,
    ornaments: nextTree.ornaments,
  }
  await storage.write(saved)

  return {
    status: 200,
    body: saved,
  }
}
