import { Search, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Destination } from '@/app/navigation';
import { searchDestinations } from '@/lib/search';
import { cn } from '@/lib/utils';
import { useUi } from '@/stores/ui';

/**
 * Busca compartilhada: aparece embaixo no celular (técnica 6) e como paleta
 * centralizada no computador (Ctrl/Cmd + K).
 * Por enquanto busca telas do app; a busca em lançamentos chega junto com as contas.
 */
export function SearchPanel({ variant }: { variant: 'bottom' | 'dialog' }) {
  const navigate = useNavigate();
  const closeSearch = useUi((s) => s.closeSearch);
  const scope = useUi((s) => s.searchScope);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => searchDestinations(query), [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const go = (d: Destination) => {
    navigate(d.path);
    closeSearch();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      const target = results[active];
      if (target) go(target);
    } else if (e.key === 'Escape') {
      closeSearch();
    }
  };

  const list = (
    <ul id={listId} role="listbox" aria-label="Resultados" className="max-h-[45dvh] overflow-y-auto p-1.5">
      {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">Nada encontrado.</li>}
      {results.map((d, i) => {
        const Icon = d.icon;
        return (
          <li key={d.path} role="option" aria-selected={i === active}>
            <button
              type="button"
              id={`${listId}-${i}`}
              onClick={() => go(d)}
              onMouseEnter={() => setActive(i)}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm',
                i === active ? 'bg-primary/15 text-foreground' : 'text-muted-foreground',
              )}
            >
              <Icon className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
              {d.label}
            </button>
          </li>
        );
      })}
      <li className="px-3 pb-2 pt-3 text-xs text-muted-foreground">
        A busca em contas e dívidas chega junto com os lançamentos.
      </li>
    </ul>
  );

  const field = (
    <div className="flex items-center gap-2 px-4">
      <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      {scope && (
        <span className="shrink-0 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary-text">
          em {scope}
        </span>
      )}
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
        aria-label="Buscar"
        placeholder="Buscar no app"
        enterKeyHint="go"
        autoComplete="off"
        className="h-14 min-w-0 flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      <button
        type="button"
        onClick={closeSearch}
        aria-label="Fechar busca"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-card"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );

  if (variant === 'dialog') {
    return (
      <div>
        {field}
        <div className="border-t border-border">{list}</div>
      </div>
    );
  }

  // Embaixo: resultados acima, campo colado no fim da tela (alcance do polegar).
  return (
    <div className="pointer-events-auto overflow-hidden rounded-3xl border border-border bg-card-elevated/95 shadow-pill backdrop-blur-xl">
      <div className="border-b border-border">{list}</div>
      {field}
    </div>
  );
}
