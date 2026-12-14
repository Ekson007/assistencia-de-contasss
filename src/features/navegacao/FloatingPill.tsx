import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { TABS, tabIndexOf, type TabDef } from '@/app/navigation';
import { cn } from '@/lib/utils';
import { useUi } from '@/stores/ui';
import { TabShortcuts } from './TabShortcuts';

function PillItem({ tab, active, compact }: { tab: TabDef; active: boolean; compact: boolean }) {
  const Icon = tab.icon;
  return (
    <TabShortcuts tab={tab}>
      <Link
        to={tab.path}
        aria-current={active ? 'page' : undefined}
        aria-label={tab.label}
        className="no-callout relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-full"
      >
        {active && (
          <motion.span
            layoutId="pill-active"
            className="absolute inset-0 rounded-full bg-primary/15"
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          />
        )}
        {/* Técnica 5: o ícone da aba selecionada "pula" e fica mais forte. */}
        <motion.span
          className={cn('relative z-10', active ? 'text-primary' : 'text-muted-foreground')}
          animate={active ? { scale: [1, 1.3, 1], y: [0, -3, 0] } : { scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 1.8} />
        </motion.span>
        <motion.span
          aria-hidden="true"
          className={cn(
            'relative z-10 overflow-hidden text-[10.5px] font-medium leading-none',
            active ? 'text-primary-text' : 'text-muted-foreground',
          )}
          initial={false}
          animate={{ height: compact ? 0 : 13, opacity: compact ? 0 : 1, marginTop: compact ? 0 : 4 }}
        >
          {tab.label}
        </motion.span>
      </Link>
    </TabShortcuts>
  );
}

/**
 * Técnica 2: pílula flutuante de navegação.
 * Técnica 1: encolhe (some o texto, diminui a altura) quando a página rola para baixo.
 */
export function FloatingPill() {
  const compact = useUi((s) => s.navCompact);
  const { pathname } = useLocation();
  const activeIndex = tabIndexOf(pathname);

  return (
    <motion.nav
      aria-label="Navegação principal"
      initial={false}
      animate={{ height: compact ? 48 : 64 }}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      className="pointer-events-auto flex min-w-0 flex-1 items-stretch gap-0.5 rounded-full border border-border bg-card-elevated/80 p-1.5 shadow-pill backdrop-blur-xl"
    >
      {TABS.map((tab, i) => (
        <PillItem key={tab.path} tab={tab} active={i === activeIndex} compact={compact} />
      ))}
    </motion.nav>
  );
}
