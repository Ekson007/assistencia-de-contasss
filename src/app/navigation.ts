import { CreditCard, History, Home, Landmark, Receipt, Settings, type LucideIcon } from 'lucide-react';

export interface Destination {
  path: string;
  label: string;
  icon: LucideIcon;
  keywords: string[];
}

export interface TabDef extends Destination {
  /** Texto do atalho "novo ..." (segurar o ícone). Ausente = não há lançamento nessa aba. */
  newLabel?: string;
}

/** As 5 telas principais: ordem = ordem do gesto de deslizar entre abas. */
export const TABS: TabDef[] = [
  { path: '/', label: 'Início', icon: Home, keywords: ['resumo', 'painel', 'home'] },
  { path: '/contas', label: 'Contas', icon: Receipt, keywords: ['pagar', 'pagas', 'vencimento', 'boleto'], newLabel: 'Nova conta' },
  { path: '/dividas', label: 'Dívidas', icon: Landmark, keywords: ['credor', 'acordo', 'juros'], newLabel: 'Nova dívida' },
  { path: '/parcelas', label: 'Parcelas', icon: CreditCard, keywords: ['parcelado', 'compra', 'parcelas futuras', 'cartão'], newLabel: 'Nova compra parcelada' },
  { path: '/historico', label: 'Histórico', icon: History, keywords: ['movimentações', 'pagamentos', 'estorno'] },
];

export const EXTRA_LINKS: Destination[] = [
  { path: '/configuracoes', label: 'Configurações', icon: Settings, keywords: ['ajustes', 'conta', 'sair', 'navegação', 'laboratório', 'conexão'] },
];

export const DESTINATIONS: Destination[] = [...TABS, ...EXTRA_LINKS];

function clean(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

/** Posição da aba na barra, ou -1 se a tela não for uma aba principal. */
export function tabIndexOf(pathname: string): number {
  const p = clean(pathname);
  return TABS.findIndex((t) => t.path === p);
}

export function isTopLevel(pathname: string): boolean {
  return tabIndexOf(pathname) !== -1;
}
