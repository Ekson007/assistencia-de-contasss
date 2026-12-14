import { useEffect, type RefObject } from 'react';
import { useUi } from '@/stores/ui';

/** Técnica 1: rolar para baixo encolhe a barra; rolar para cima (ou voltar ao topo) expande. */
export function useCompactOnScroll(ref: RefObject<HTMLElement | null>, enabled = true) {
  const setCompact = useUi((s) => s.setNavCompact);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let last = el.scrollTop;

    const onScroll = () => {
      const y = el.scrollTop;
      const delta = y - last;
      if (y <= 8) setCompact(false);
      else if (delta > 6) setCompact(true);
      else if (delta < -6) setCompact(false);
      if (Math.abs(delta) > 6) last = y;
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      setCompact(false);
    };
  }, [ref, enabled, setCompact]);
}
