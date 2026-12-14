import { CheckCircle2, Clock, TriangleAlert, Wallet } from 'lucide-react';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { isSupabaseConfigured } from '@/lib/supabase';
import { EmptyTab } from './EmptyTab';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 5) return 'Boa noite';
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

const SUMMARY = [
  { label: 'A pagar no mês', icon: Clock, tone: 'text-primary' },
  { label: 'Pagas no mês', icon: CheckCircle2, tone: 'text-success' },
  { label: 'Em atraso', icon: TriangleAlert, tone: 'text-danger' },
];

export default function InicioPage() {
  return (
    <ScrollPage title="Início" subtitle={`${greeting()}!`}>
      {!isSupabaseConfigured && (
        <p className="mb-5 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm leading-relaxed">
          Supabase ainda não conectado: o app está em modo de visualização. Veja o passo a passo em Configurações.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {SUMMARY.map(({ label, icon: Icon, tone }) => (
          <section key={label} className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
              {label}
            </div>
            <p className="tabular mt-3 font-display text-2xl font-semibold" aria-label="Sem valor ainda">
              —
            </p>
          </section>
        ))}
      </div>

      <div className="mt-6">
        <EmptyTab
          icon={Wallet}
          title="Seu resumo aparece aqui"
          text="Os totais do mês serão calculados a partir das suas contas, dívidas e parcelas. Esses lançamentos chegam na próxima etapa."
        />
      </div>
    </ScrollPage>
  );
}
