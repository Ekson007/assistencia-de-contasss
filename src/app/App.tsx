import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { MotionConfig } from 'framer-motion';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from '@/components/Toaster';
import { UpdatePrompt } from '@/components/UpdatePrompt';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { CACHE_MAX_AGE, persister, queryClient } from '@/lib/query-client';
import { APP_VERSION } from '@/lib/version';
import { router } from './router';

export function App() {
  return (
    // reducedMotion="user": respeita "reduzir movimento" do sistema.
    <MotionConfig reducedMotion="user">
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister, maxAge: CACHE_MAX_AGE, buster: APP_VERSION }}
      >
        <AuthProvider>
          <RouterProvider router={router} />
          <Toaster />
          <UpdatePrompt />
        </AuthProvider>
      </PersistQueryClientProvider>
    </MotionConfig>
  );
}
