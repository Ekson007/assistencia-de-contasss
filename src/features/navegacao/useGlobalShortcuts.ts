import { useEffect } from 'react';
import { useUi } from '@/stores/ui';

/** Ctrl/Cmd + K abre ou fecha a busca (celular com teclado físico e computador). */
export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const { searchOpen, openSearch, closeSearch } = useUi.getState();
        if (searchOpen) closeSearch();
        else openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
