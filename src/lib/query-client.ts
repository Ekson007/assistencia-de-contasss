import { QueryClient } from '@tanstack/react-query';
import { createIdbPersister } from './offline/persister';

export const CACHE_MAX_AGE = 1000 * 60 * 60 * 24 * 7; // 7 dias

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: CACHE_MAX_AGE, // precisa ser >= ao maxAge do cache persistido
      retry: 1,
      networkMode: 'offlineFirst', // sem internet: mostra o cache em vez de falhar
    },
    mutations: {
      // 'always' = tenta na hora e FALHA se estiver offline.
      // O padrão ('online') deixaria a ação pausada e a executaria depois, sozinha.
      // Para dinheiro isso é perigoso; fila offline só quando houver sincronização segura.
      networkMode: 'always',
      retry: false,
    },
  },
});

export const persister = createIdbPersister();
