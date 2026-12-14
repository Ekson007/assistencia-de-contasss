import { describe, expect, it } from 'vitest';
import { TABS, isTopLevel, tabIndexOf } from './navigation';

describe('navegação', () => {
  it('tem as 5 abas principais na ordem da barra', () => {
    expect(TABS.map((t) => t.path)).toEqual(['/', '/contas', '/dividas', '/parcelas', '/historico']);
  });

  it('acha a aba pelo caminho, ignorando barra final', () => {
    expect(tabIndexOf('/')).toBe(0);
    expect(tabIndexOf('/contas/')).toBe(1);
    expect(tabIndexOf('/historico')).toBe(4);
  });

  it('telas internas não são abas principais', () => {
    expect(isTopLevel('/dividas/exemplo')).toBe(false);
    expect(isTopLevel('/configuracoes')).toBe(false);
    expect(isTopLevel('/dividas')).toBe(true);
  });
});
