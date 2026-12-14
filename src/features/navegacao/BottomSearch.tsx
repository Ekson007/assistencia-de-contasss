import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useKeyboardOffset } from '@/hooks/useKeyboardOffset';
import { useUi } from '@/stores/ui';
import { FloatingPill } from './FloatingPill';
import { SearchPanel } from './SearchPanel';

/**
 * Técnica 6: busca na parte de baixo da tela.
 * Fechada: um botão ao lado da pílula. Aberta: ocupa o rodapé, acima do teclado.
 */
export function BottomDock() {
  const searchOpen = useUi((s) => s.searchOpen);
  const openSearch = useUi((s) => s.openSearch);
  const closeSearch = useUi((s) => s.closeSearch);
  const keyboard = useKeyboardOffset();

  return (
    <>
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 z-30 bg-background/70 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div
        className="pointer-events-none fixed inset-x-0 z-40 px-3 dock-pad"
        style={{ bottom: searchOpen ? keyboard : 0 }}
      >
        <div className="grid items-end">
          <AnimatePresence initial={false}>
            {searchOpen ? (
              <motion.div
                key="search"
                className="[grid-area:1/1]"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              >
                <SearchPanel variant="bottom" />
              </motion.div>
            ) : (
              <motion.div
                key="nav"
                className="flex items-end gap-3 [grid-area:1/1]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.18 }}
              >
                <FloatingPill />
                <SearchButton onClick={() => openSearch()} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function SearchButton({ onClick }: { onClick: () => void }) {
  const compact = useUi((s) => s.navCompact);
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Buscar"
      initial={false}
      animate={{ height: compact ? 48 : 64, width: compact ? 48 : 64 }}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      className="pointer-events-auto flex shrink-0 items-center justify-center rounded-full border border-border bg-card-elevated/80 text-foreground shadow-pill backdrop-blur-xl"
    >
      <Search className="h-[22px] w-[22px]" />
    </motion.button>
  );
}
