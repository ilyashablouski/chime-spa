import { INDEXED_DB } from '@/shared/constants/STORAGE_KEYS'

const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(INDEXED_DB.name, INDEXED_DB.version)
    request.onupgradeneeded = () => request.result.createObjectStore(INDEXED_DB.store)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

const runTransaction = async <Result>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<Result>,
) => {
  const database = await openDatabase()

  return new Promise<Result>((resolve, reject) => {
    const transaction = database.transaction(INDEXED_DB.store, mode)
    const request = action(transaction.objectStore(INDEXED_DB.store))
    transaction.oncomplete = () => {
      database.close()
      resolve(request.result)
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error)
    }
  })
}

export const putFile = (fileId: string, file: Blob) =>
  runTransaction('readwrite', (store) => store.put(file, fileId))

export const getFile = (fileId: string) =>
  runTransaction<Blob | undefined>('readonly', (store) => store.get(fileId))

export const getAllFileIds = () => runTransaction('readonly', (store) => store.getAllKeys())
