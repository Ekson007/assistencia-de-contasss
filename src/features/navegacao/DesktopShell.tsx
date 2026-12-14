import { motion } from 'framer-motion';
import { LogOut, Search, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { TABS, tabIndexOf } from '@/app/navigation';
import { Logo } from '@/components/Logo';
import { OfflineBanner } from '@/components/OfflineBanner';
import { useAuth } from '@/features/auth/AuthProvider';
import { cn } from '@/lib/utils';
import { useUi } from '@/stores/ui';
import { ExpandingFab } from './ExpandingFab';
import { PageStage } from './PageStage';
import { SearchDialog } from './SearchDialog';
import { TabShortcuts } from './TabShortcuts';

/** Computador: menu lateral fixo, busca em paleta (Ctrl/Cmd+K) e conteúdo centralizado. */
export function DesktopShell() {
  const { pathname } = useLocation();
  const activeIndex = tabIndexOf(pathname);
  const openSearch = useUi((s) => s.openSearch);
  const { session, signOut } = useAuth();
  const settingsActive = pathname === '/configuracoes';

  const itemClass = (active: boolean) =>
    cn(
      'relative flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] transition-colors',
      active ? 'text-primary-text' : 'text-muted-foreground hover:bg-card hover:text-foreground',
    );

  return (
    <div className="flex h-dvh bg-background">
      <OfflineBanner />
      <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card/40 p-4">
        <Logo className="px-2 pb-6 pt-2" />

        <button
          type="button"
          onClick={() => openSearch()}
          className="mb-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 text-left text-sm text-muted-foreground hover:text-foreground"
        >
          <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="flex-1">Buscar</span>
          <kbd className="rounded-md border border-border px-1.5 py-0.5 text-[11px]">Ctrl K</kbd>
        </button>

        <nav aria-label="Navegação principal" className="flex-1 space-y-1">
          {TABS.map((tab, i) => {
            const active = i === activeIndex;
            return (
              <TabShortcuts key={tab.path} tab={tab}>
                <Link to={tab.path} aria-current={active ? 'page' : undefined} className={itemClass(active)}>
                  {active && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-2xl bg-primary/15"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <tab.icon className="relative h-5 w-5" strokeWidth={active ? 2.4 : 1.8} aria-hidden="true" />
                  <span className="relative">{tab.label}</span>
                </Link>
              </TabShortcuts>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-border pt-3">
          <Link to="/configuracoes" className={itemClass(settingsActive)}>
            <Settings className="h-5 w-5" aria-hidden="true" />
            Configurações
          </Link>
          {session && (
            <button
              type="button"
              onClick={() => void signOut()}
              className="flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] text-danger hover:bg-danger/10"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
              Sair
            </button>
          )}
        </div>
      </aside>

      <main className="relative min-w-0 flex-1">
        <div className="mx-auto h-full max-w-5xl">
          <PageStage slide={false} />
        </div>
      </main>

      <ExpandingFab />
      <SearchDialog />
    </div>
  );
}
