import { useIsDesktop } from '@/hooks/useMediaQuery';
import { DesktopShell } from './DesktopShell';
import { MobileShell } from './MobileShell';
import { useGlobalShortcuts } from './useGlobalShortcuts';

export function AppShell() {
  const isDesktop = useIsDesktop();
  useGlobalShortcuts();
  return isDesktop ? <DesktopShell /> : <MobileShell />;
}
