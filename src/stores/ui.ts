import { create } from 'zustand';

export interface Toast {
  id: number;
  message: string;
}

interface UiState {
  /** Técnica 1: a barra inferior encolhe quando a página rola para baixo. */
  navCompact: boolean;
  setNavCompact: (value: boolean) => void;

  drawerOpen: boolean;
  setDrawerOpen: (value: boolean) => void;

  searchOpen: boolean;
  searchScope: string | null;
  openSearch: (scope?: string | null) => void;
  closeSearch: () => void;

  fabOpen: boolean;
  setFabOpen: (value: boolean) => void;

  toasts: Toast[];
  notify: (message: string) => void;
}

let nextToastId = 1;

export const useUi = create<UiState>()((set) => ({
  navCompact: false,
  setNavCompact: (value) => set((s) => (s.navCompact === value ? s : { navCompact: value })),

  drawerOpen: false,
  setDrawerOpen: (value) => set({ drawerOpen: value }),

  searchOpen: false,
  searchScope: null,
  openSearch: (scope = null) => set({ searchOpen: true, searchScope: scope, fabOpen: false }),
  closeSearch: () => set({ searchOpen: false, searchScope: null }),

  fabOpen: false,
  setFabOpen: (value) => set({ fabOpen: value }),

  toasts: [],
  notify: (message) => {
    const id = nextToastId++;
    set((s) => ({ toasts: [...s.toasts, { id, message }] }));
    window.setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 2800);
  },
}));
