import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useUi } from '@/stores/ui';
import { SearchPanel } from './SearchPanel';

/** Computador: paleta de busca centralizada (Ctrl/Cmd + K). */
export function SearchDialog() {
  const open = useUi((s) => s.searchOpen);
  const closeSearch = useUi((s) => s.closeSearch);
  return (
    <Dialog open={open} onOpenChange={(v) => !v && closeSearch()}>
      <DialogContent>
        <DialogTitle className="sr-only">Buscar</DialogTitle>
        <DialogDescription className="sr-only">Digite para ir a uma tela do app.</DialogDescription>
        <SearchPanel variant="dialog" />
      </DialogContent>
    </Dialog>
  );
}
