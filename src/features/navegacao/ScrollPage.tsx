import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, Menu } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { useCompactOnScroll } from '@/hooks/useCompactOnScroll';
import { useGoBack } from '@/hooks/useGoBack';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { useUi } from '@/stores/ui';

interface ScrollPageProps {
  title: string;
  subtitle?: string;
  /** 'menu' = abas principais (abre a gaveta); 'back' = tela interna (voltar). */
  leading?: 'menu' | 'back';
  children: ReactNode;
}

/**
 * Técnica 9: título grande que encolhe e vira título da barra superior ao rolar.
 * Também alimenta a técnica 1 (barra inferior encolhe ao rolar para baixo).
 */
export function ScrollPage({ title, subtitle, leading = 'menu', children }: ScrollPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const setDrawerOpen = useUi((s) => s.setDrawerOpen);
  const goBack = useGoBack('/');

  const { scrollY } = useScroll({ container: ref });
  const barOpacity = useTransform(scrollY, [36, 84], [0, 1]);
  const titleScale = useTransform(scrollY, [0, 90], [1, 0.82]);
  const titleOpacity = useTransform(scrollY, [0, 70], [1, 0]);

  useCompactOnScroll(ref, !isDesktop);

  const showMenu = leading === 'menu' && !isDesktop;
  const showBack = leading === 'back';

  return (
    <div ref={ref} className="h-full overflow-y-auto overscroll-contain">
      <header className="sticky top-0 z-20 pt-safe">
        <motion.div
          aria-hidden="true"
          style={{ opacity: barOpacity }}
          className="absolute inset-0 border-b border-border bg-background/85 backdrop-blur-xl"
        />
        <div className="relative flex h-14 items-center px-3">
          <div className="w-11">
            {showMenu && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Abrir menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-card"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
            {showBack && (
              <button
                type="button"
                onClick={goBack}
                aria-label="Voltar"
                className="flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-card"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}
          </div>
          <motion.p
            aria-hidden="true"
            style={{ opacity: barOpacity }}
            className="flex-1 truncate text-center font-display text-[15px] font-semibold"
          >
            {title}
          </motion.p>
          <div className="w-11" />
        </div>
      </header>

      <div className="pb-dock px-5 pt-1 lg:px-8">
        <motion.div style={{ scale: titleScale, opacity: titleOpacity, transformOrigin: 'left center' }}>
          <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </motion.div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
