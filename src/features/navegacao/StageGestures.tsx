import { motion, useDragControls, type PanInfo } from 'framer-motion';
import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TABS, isTopLevel, tabIndexOf } from '@/app/navigation';
import { useGoBack } from '@/hooks/useGoBack';
import { useUi } from '@/stores/ui';

/** Faixa de 20px na borda esquerda, reservada ao menu lateral ou a "voltar". */
const EDGE = 20;

/**
 * Gestos de toque da área de conteúdo (só no celular):
 *  - Técnica 4: nas abas principais, deslizar para os lados troca de aba.
 *  - Técnica 7: nas abas principais, arrastar da borda esquerda abre o menu lateral.
 *  - Técnica 10: nas telas internas, arrastar da borda esquerda volta.
 * A borda esquerda nunca faz duas coisas: depende de a tela ser principal ou interna.
 */
export function StageGestures({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const goBack = useGoBack('/');
  const controls = useDragControls();
  const setDrawerOpen = useUi((s) => s.setDrawerOpen);
  const edgeStart = useRef<number | null>(null);

  const topLevel = isTopLevel(pathname);
  const index = tabIndexOf(pathname);

  // Técnica 4: começa o gesto fora da borda reservada e só com toque/caneta.
  const onStagePointerDown = (e: PointerEvent) => {
    if (!topLevel || e.pointerType === 'mouse' || e.clientX <= EDGE) return;
    controls.start(e);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (topLevel) {
      const dir = offset.x < -70 || velocity.x < -500 ? 1 : offset.x > 70 || velocity.x > 500 ? -1 : 0;
      const next = TABS[index + dir];
      if (dir !== 0 && next) navigate(next.path);
    } else if (offset.x > 90 || velocity.x > 600) {
      goBack();
    }
  };

  // Borda esquerda: abre o menu (aba principal) ou inicia "voltar" (tela interna).
  const onEdgeDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    if (topLevel) edgeStart.current = e.clientX;
    else controls.start(e);
  };
  const onEdgeMove = (e: PointerEvent) => {
    if (edgeStart.current === null) return;
    if (e.clientX - edgeStart.current > 28) {
      edgeStart.current = null;
      setDrawerOpen(true);
    }
  };
  const onEdgeEnd = () => {
    edgeStart.current = null;
  };

  return (
    <>
      <motion.div
        className="h-full touch-pan-y"
        drag="x"
        dragListener={false}
        dragControls={controls}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={topLevel ? 0.22 : { left: 0, right: 0.9 }}
        dragSnapToOrigin
        onPointerDown={onStagePointerDown}
        onDragEnd={onDragEnd}
      >
        {children}
      </motion.div>
      <div
        aria-hidden="true"
        className="fixed inset-y-0 left-0 z-40 w-5 touch-none"
        onPointerDown={onEdgeDown}
        onPointerMove={onEdgeMove}
        onPointerUp={onEdgeEnd}
        onPointerCancel={onEdgeEnd}
      />
    </>
  );
}
