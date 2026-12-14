import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyTabProps {
  icon: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
}

/**
 * Estado vazio das abas ainda sem funcionalidade (Etapa 2).
 * As linhas cinzas abaixo são só uma pré-visualização do layout: não são dados.
 */
export function EmptyTab({ icon: Icon, title, text, children }: EmptyTabProps) {
  return (
    <>
      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground">{text}</p>
        {children && <div className="mt-5">{children}</div>}
      </section>

      <p className="mb-3 mt-8 text-sm font-medium text-muted-foreground">Prévia do layout</p>
      <ul className="space-y-3" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i} className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-card-elevated" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/5 rounded-full bg-card-elevated" />
              <div className="h-3 w-1/4 rounded-full bg-card-elevated/60" />
            </div>
            <div className="h-3 w-14 rounded-full bg-card-elevated" />
          </li>
        ))}
      </ul>
    </>
  );
}
