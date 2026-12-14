import { ScrollPage } from '@/features/navegacao/ScrollPage';

/** Tela interna só para testar "deslizar para voltar" (técnica 10). Sai na Etapa 4. */
export default function DetalheExemploPage() {
  return (
    <ScrollPage title="Tela de exemplo" subtitle="Detalhe de uma dívida (modelo)" leading="back">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="font-display text-lg font-semibold">Como testar</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          No celular, arraste a partir da borda esquerda da tela para a direita para voltar. No computador, use o botão
          de voltar no topo.
        </p>
      </section>
      <ul className="mt-6 space-y-3" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <li key={i} className="h-16 rounded-2xl border border-border bg-card/60" />
        ))}
      </ul>
    </ScrollPage>
  );
}
