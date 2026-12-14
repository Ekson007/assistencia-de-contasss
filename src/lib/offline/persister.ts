import type { PersistedClient, Persister } from '@tanstack/react-query-persist-client';

const DB_NAME = 'assistencia-de-contas';
const STORE = 'cache';
const KEY = 'react-query';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T = unknown>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest,
): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const request = action(db.transaction(STORE, mode).objectStore(STORE));
    request.onsuccess = () => resolve(request.result as T);
    request.onerror = () => reject(request.error);
  }).finally(() => db.close());
}

/**
 * Guarda o cache de LEITURA do TanStack Query no IndexedDB.
 * Fase 1 do offline: só leitura. Lançamentos offline ficam para uma fase futura.
 */
export function createIdbPersister(): Persister {
  return {
    persistClient: async (client: PersistedClient) => {
      await run('readwrite', (store) => store.put(client, KEY));
    },
    restoreClient: async () => run<PersistedClient | undefined>('readonly', (store) => store.get(KEY)),
    removeClient: async () => {
      await run('readwrite', (store) => store.delete(KEY));
    },
  };
}
