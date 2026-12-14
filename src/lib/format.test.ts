import { describe, expect, it } from 'vitest';
import { formatBRL, parseBRLToCents } from './format';

// O Intl usa espaço sem quebra (U+00A0) entre "R$" e o número.
const nbsp = '\u00a0';

describe('formatBRL', () => {
  it('formata centavos em reais', () => {
    expect(formatBRL(0)).toBe(`R$${nbsp}0,00`);
    expect(formatBRL(5)).toBe(`R$${nbsp}0,05`);
    expect(formatBRL(123456)).toBe(`R$${nbsp}1.234,56`);
  });

  it('recusa números não inteiros', () => {
    expect(() => formatBRL(10.5)).toThrow();
    expect(() => formatBRL(Number.NaN)).toThrow();
  });
});

describe('parseBRLToCents', () => {
  it('converte texto em centavos sem usar ponto flutuante', () => {
    expect(parseBRLToCents('R$ 1.234,56')).toBe(123456);
    expect(parseBRLToCents('10')).toBe(1000);
    expect(parseBRLToCents('0,5')).toBe(50);
    expect(parseBRLToCents('19,99')).toBe(1999);
  });

  it('recusa valores inválidos', () => {
    expect(parseBRLToCents('')).toBeNull();
    expect(parseBRLToCents('abc')).toBeNull();
    expect(parseBRLToCents('-5,00')).toBeNull();
    expect(parseBRLToCents('1,234')).toBeNull();
  });
});
