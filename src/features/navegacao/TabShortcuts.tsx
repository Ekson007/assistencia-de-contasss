import { ExternalLink, Search, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TabDef } from '@/app/navigation';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { useUi } from '@/stores/ui';

/**
 * Técnica 8: segurar (toque longo) o ícone da aba abre atalhos.
 * No computador, o mesmo menu abre com o botão direito.
 */
export function TabShortcuts({ tab, children }: { tab: TabDef; children: ReactNode }) {
  const navigate = useNavigate();
  const openSearch = useUi((s) => s.openSearch);
  const notify = useUi((s) => s.notify);

  return (
    <ContextMenu
      onOpenChange={(open) => {
        if (open && 'vibrate' in navigator) navigator.vibrate(10); // Android; o Safari do iPhone ignora
      }}
    >
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>{tab.label}</ContextMenuLabel>
        <ContextMenuItem onSelect={() => navigate(tab.path)}>
          <ExternalLink className="h-4 w-4 text-primary" /> Abrir {tab.label}
        </ContextMenuItem>
        <ContextMenuItem onSelect={() => openSearch(tab.label)}>
          <Search className="h-4 w-4 text-primary" /> Buscar aqui
        </ContextMenuItem>
        {tab.newLabel && (
          <>
            <ContextMenuSeparator />
            <ContextMenuItem onSelect={() => notify('Disponível nas próximas etapas')}>
              <Plus className="h-4 w-4 text-primary" /> {tab.newLabel}
            </ContextMenuItem>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
}
