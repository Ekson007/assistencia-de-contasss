import { AnimatePresence, motion } from 'framer-motion';
import { BadgeDollarSign, CreditCard, Landmark, Plus, Receipt } from 'lucide-react';
import { useEffect } from 'react';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';
import { useUi } from '@/stores/ui';

const ACTIONS = [
  { label: 'Nova conta', icon: Receipt },
  { label: 'Nova dívida', icon: Landmark },
  { label: 'Compra parcelada', icon: CreditCard },
  { label: 'Registrar pagamento', icon: BadgeDollarSign },
];

/**
 * Técnica 3: o botão "+" cresce e vira um menu de ações rápidas.
 * As ações só avisam que chegam nas próximas etapas (não há lançamentos ainda).
 */
export function ExpandingFab() {
  const open = useUi((s) => s.fabOpen);
  const setOpen = useUi((s) => s.setFabOpen);
  const compact = useUi((s) => s.navCompact);
  const searchOpen = useUi((s) => s.searchOpen);
  const notify = useUi((s) => s.notify);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  if (searchOpen) return null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="fab-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-background/60 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <motion.div
        animate={{ y: !isDesktop && compact ? 14 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        className={cn('fixed right-4 z-40', isDesktop ? 'bottom-6 right-6' : 'fab-offset')}
      >
        <motion.div
          layout
          style={{ borderRadius: 28 }}
          className={cn(
            'flex flex-col items-end overflow-hidden border transition-colors duration-200',
            open ? 'w-64 border-border bg-card-elevated shadow-pill' : 'w-14 border-transparent bg-transparent',
          )}
          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
        >
          <AnimatePresence>
            {open && (
              <motion.ul
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full p-2 pb-1"
                role="menu"
                aria-label="Ações rápidas"
              >
                {ACTIONS.map(({ label, icon: Icon }, i) => (
                  <motion.li
                    key={label}
                    role="none"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setOpen(false);
                        notify('Disponível nas próximas etapas');
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm hover:bg-primary/15"
                    >
                      <Icon className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
                      {label}
                    </button>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          <motion.button
            layout="position"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Fechar ações rápidas' : 'Abrir ações rápidas'}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-solid text-primary-foreground shadow-fab"
          >
            <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 420, damping: 28 }}>
              <Plus className="h-6 w-6" strokeWidth={2.4} />
            </motion.span>
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  );
}
