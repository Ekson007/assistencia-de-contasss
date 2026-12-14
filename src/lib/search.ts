import { DESTINATIONS, type Destination } from '@/app/navigation';

export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Busca por destinos do app, ignorando acentos e maiúsculas. */
export function searchDestinations(query: string, list: Destination[] = DESTINATIONS): Destination[] {
  const q = normalizeText(query.trim());
  if (!q) return list;
  return list.filter(
    (d) => normalizeText(d.label).includes(q) || d.keywords.some((k) => normalizeText(k).includes(q)),
  );
}
