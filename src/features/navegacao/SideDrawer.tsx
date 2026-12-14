import { LogOut, Settings } from 'lucide-react';
import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { TABS } from '@/app/navigation';
import { LogoMark } from '@/components/Logo';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { useAuth } from '@/features/auth/AuthProvider';
import { useUi } from '@/stores/ui';

/**
 * Técnica 7: menu lateral deslizante (celular).
 * Abre pelo botão de menu ou arrastando a borda esquerda (ver StageGestures);
 * fecha arrastando para a esquerda, tocando fora ou com Esc.
 * No computador este conteúdo vive na barra lateral fixa.
 */
export function SideDrawer() {
  const open = useUi((s) => s.drawerOpen);
  const setOpen = useUi((s) => s.setDrawerOpen);
  const { session, signOut } = useAuth();
  const startX = useRef<number | null>(null);

  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onMove = (e: PointerEvent) => {
    if (startX.current !== null && startX.current - e.clientX > 60) {
      startX.current = null;
      setOpen(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="left"
        className="touch-pan-y p-0"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (startX.current = null)}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Navegação e configurações do aplicativo.</SheetDescription>

        <div className="flex items-center gap-3 px-5 pb-4 pt-safe">
          <div className="flex items-center gap-3 pt-6">
            <LogoMark className="h-11 w-11" />
            <p className="font-display text-base font-semibold leading-tight">
              Assistência
              <br />
              de Contas
            </p>
          </div>
        </div>

        <nav aria-label="Menu" className="flex-1 overflow-y-auto px-3 py-2">
          <ul className="space-y-1">
            {TABS.map((t) => (
              <li key={t.path}>
                <Link
                  to={t.path}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] hover:bg-primary/10"
                >
                  <t.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  {t.label}
                </Link>
              </li>
            ))}
            <li className="my-2 h-px bg-border" />
            <li>
              <Link
                to="/configuracoes"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] hover:bg-primary/10"
              >
                <Settings className="h-5 w-5 text-primary" aria-hidden="true" />
                Configurações
              </Link>
            </li>
          </ul>
        </nav>

        {session && (
          <div className="border-t border-border p-3 pb-safe">
            <p className="truncate px-3 pb-2 pt-1 text-xs text-muted-foreground">{session.user.email}</p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                void signOut();
              }}
              className="flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] text-danger hover:bg-danger/10"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
              Sair
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
