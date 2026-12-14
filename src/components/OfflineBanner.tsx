import { AnimatePresence, motion } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

export function OfflineBanner() {
  const online = useOnlineStatus();
  return (
    <AnimatePresence>
      {!online && (
        <motion.div
          role="status"
          initial={{ y: -56, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -56, opacity: 0 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[75] flex justify-center pt-safe"
        >
          <div className="mt-2 flex items-center gap-2 rounded-full border border-border bg-card-elevated px-4 py-2 text-sm shadow-pill">
            <WifiOff className="h-4 w-4 text-danger" aria-hidden="true" />
            Sem conexão: modo leitura
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
