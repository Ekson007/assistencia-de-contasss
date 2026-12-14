import { describe, expect, it } from 'vitest';
import { normalizeText, searchDestinations } from './search';

describe('searchDestinations', () => {
  it('devolve tudo quando a busca está vazia', () => {
    expect(searchDestinations('').length).toBeGreaterThanOrEqual(6);
  });

  it('ignora acentos e maiúsculas', () => {
    expect(normalizeText('Dívidas')).toBe('dividas');
    expect(searchDestinations('DIVIDAS').map((d) => d.path)).toContain('/dividas');
    expect(searchDestinations('configuracoes').map((d) => d.path)).toContain('/configuracoes');
  });

  it('encontra por palavra-chave', () => {
    expect(searchDestinations('estorno').map((d) => d.path)).toContain('/historico');
    expect(searchDestinations('cartao').map((d) => d.path)).toContain('/parcelas');
  });

  it('não devolve nada para texto sem relação', () => {
    expect(searchDestinations('zzzzzz')).toEqual([]);
  });
});
