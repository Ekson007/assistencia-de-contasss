import { OfflineBanner } from '@/components/OfflineBanner';
import { BottomDock } from './BottomSearch';
import { ExpandingFab } from './ExpandingFab';
import { PageStage } from './PageStage';
import { SideDrawer } from './SideDrawer';
import { StageGestures } from './StageGestures';

/** Celular: pílula flutuante, busca embaixo, botão "+", menu lateral e gestos. */
export function MobileShell() {
  return (
    <div className="relative h-dvh overflow-hidden bg-background">
      <OfflineBanner />
      <StageGestures>
        <PageStage slide />
      </StageGestures>
      <ExpandingFab />
      <BottomDock />
      <SideDrawer />
    </div>
  );
}
