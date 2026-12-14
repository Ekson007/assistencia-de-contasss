import { AnimatePresence, motion } from 'framer-motion';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Button } from '@/components/ui/button';

/** Avisa que há versão nova; só atualiza quando a pessoa tocar em "Atualizar". */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  return (
    <AnimatePresence>
      {needRefresh && (
        <motion.div
          role="alertdialog"
          aria-label="Nova versão disponível"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed inset-x-3 bottom-28 z-[85] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-border bg-card-elevated p-3 pl-4 shadow-pill"
        >
          <p className="flex-1 text-sm">Nova versão disponível.</p>
          <Button size="sm" variant="ghost" onClick={() => setNeedRefresh(false)}>
            Depois
          </Button>
          <Button size="sm" onClick={() => void updateServiceWorker(true)}>
            Atualizar
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
