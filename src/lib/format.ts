/**
 * Dinheiro sempre em CENTAVOS INTEIROS. Reais só aparecem na tela.
 */
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatBRL(cents: number): string {
  if (!Number.isSafeInteger(cents)) {
    throw new RangeError('O valor em centavos precisa ser um número inteiro.');
  }
  return brl.format(cents / 100);
}

/** "R$ 1.234,56" → 123456. Retorna null se o texto não for um valor válido. */
export function parseBRLToCents(input: string): number | null {
  const cleaned = input.replace(/R\$/g, '').replace(/\s/g, '').replace(/\./g, '');
  if (!/^\d+(,\d{1,2})?$/.test(cleaned)) return null;
  const [intPart, decPart = ''] = cleaned.split(',');
  const cents = Number(intPart) * 100 + Number(decPart.padEnd(2, '0'));
  return Number.isSafeInteger(cents) ? cents : null;
}
