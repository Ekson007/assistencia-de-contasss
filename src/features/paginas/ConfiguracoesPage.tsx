import { Cloud, CloudOff, LogOut, Wifi, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/AuthProvider';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { supabaseEnv } from '@/lib/env';
import { APP_VERSION } from '@/lib/version';
import { TECHNIQUES } from './techniques';

function Row({ icon: Icon, label, value, tone }: { icon: typeof Cloud; label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Icon className={`h-5 w-5 shrink-0 ${tone ?? 'text-muted-foreground'}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}

export default function ConfiguracoesPage() {
  const online = useOnlineStatus();
  const { session, signOut } = useAuth();

  const supabaseValue =
    supabaseEnv.status === 'ok'
      ? 'Conectado ao projeto do Supabase.'
      : supabaseEnv.status === 'missing'
        ? 'Não configurado. Crie o projeto e preencha o arquivo .env.local (veja o README).'
        : supabaseEnv.reason;

  return (
    <ScrollPage title="Configurações" leading="back">
      <section aria-labelledby="sec-conexao" className="rounded-3xl border border-border bg-card px-5 py-2 shadow-card">
        <h2 id="sec-conexao" className="sr-only">
          Conexão
        </h2>
        <Row
          icon={supabaseEnv.status === 'ok' ? Cloud : CloudOff}
          label="Supabase"
          value={supabaseValue}
          tone={supabaseEnv.status === 'ok' ? 'text-success' : 'text-danger'}
        />
        <div className="h-px bg-border" />
        <Row
          icon={online ? Wifi : WifiOff}
          label="Internet"
          value={online ? 'Online.' : 'Sem conexão. O app mostra os dados guardados no aparelho (somente leitura).'}
          tone={online ? 'text-success' : 'text-danger'}
        />
        {session && (
          <>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between gap-3 py-3">
              <p className="min-w-0 truncate text-sm text-muted-foreground">{session.user.email}</p>
              <Button variant="outline" size="sm" onClick={() => void signOut()}>
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sair
              </Button>
            </div>
          </>
        )}
      </section>

      <h2 className="mb-3 mt-8 font-display text-lg font-semibold">Técnicas de navegação</h2>
      <p className="mb-4 text-sm text-muted-foreground">As 10 técnicas desta etapa e como testar cada uma.</p>
      <ol className="space-y-3">
        {TECHNIQUES.map((t) => (
          <li key={t.n} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-sm font-semibold">
              {t.n}. {t.name}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Celular:</span> {t.mobile}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Computador:</span> {t.desktop}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-center text-xs text-muted-foreground">Assistência de Contas · versão {APP_VERSION}</p>
    </ScrollPage>
  );
}
