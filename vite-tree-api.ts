import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { handleTreeRequest } from './netlify/functions/tree-handler.js'
import {
  createEmptyTreeDocument,
  normalizeSharedTreeDocument,
  type SharedTreeDocument,
} from './netlify/functions/tree-payload.js'

const TREE_API_PATH = '/api/tree'
const TREE_DATA_DIR = path.resolve(import.meta.dirname, '.data')
const TREE_DATA_FILE = path.join(TREE_DATA_DIR, 'tree.json')

const readLocalTree = async (): Promise<SharedTreeDocument | null> => {
  try {
    const raw = await readFile(TREE_DATA_FILE, 'utf8')
    return normalizeSharedTreeDocument(JSON.parse(raw) as unknown)
  } catch {
    return null
  }
}

const writeLocalTree = async (document: SharedTreeDocument) => {
  await mkdir(TREE_DATA_DIR, { recursive: true })
  await writeFile(TREE_DATA_FILE, JSON.stringify(document), 'utf8')
}

const readRequestBody = (req: IncomingMessage) =>
  new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk)
    })
    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', reject)
  })

const sendJson = (res: ServerResponse, status: number, body: unknown) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

export const treeApiPlugin = (): Plugin => ({
  name: 'tree-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const requestPath = req.url?.split('?')[0]
      if (requestPath !== TREE_API_PATH) {
        next()
        return
      }

      try {
        const bodyText = req.method === 'PUT' ? await readRequestBody(req) : ''
        const result = await handleTreeRequest(req.method ?? 'GET', bodyText, {
          read: async () => (await readLocalTree()) ?? createEmptyTreeDocument(),
          write: writeLocalTree,
        })
        sendJson(res, result.status, result.body)
      } catch {
        sendJson(res, 500, { error: 'Не удалось сохранить ёлку' })
      }
    })
  },
})
