
import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Receipt, Trash2, X } from 'lucide-react';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/features/auth/AuthProvider';

type TipoConta =
  | 'corrente'
  | 'poupanca'
  | 'carteira'
  | 'dinheiro'
  | 'cartao'
  | 'outro';

type Conta = {
  id: string;
  nome: string;
  tipo: TipoConta;
  instituicao: string | null;
  saldo_inicial_centavos: number;
  ativo: boolean;
};

const tipos: { value: TipoConta; label: string }[] = [
  { value: 'corrente', label: 'Conta corrente' },
  { value: 'poupanca', label: 'Poupança' },
  { value: 'carteira', label: 'Carteira digital' },
  { value: 'dinheiro', label: 'Dinheiro' },
  { value: 'cartao', label: 'Cartão' },
  { value: 'outro', label: 'Outro' },
];

const moeda = (centavos: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(centavos / 100);

export default function ContasPage() {
  const { session } = useAuth();

  const [contas, setContas] = useState<Conta[]>([]);
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState<TipoConta>('corrente');
  const [instituicao, setInstituicao] = useState('');
  const [saldo, setSaldo] = useState('0');
  const [editando, setEditando] = useState<string | null>(null);
  const [formularioAberto, setFormularioAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  async function carregarContas() {
    if (!supabase || !session?.user) {
      setCarregando(false);
      return;
    }

    setCarregando(true);
    setErro('');

    const { data, error } = await supabase
      .from('contas')
      .select(
        'id, nome, tipo, instituicao, saldo_inicial_centavos, ativo'
      )
      .is('deleted_at', null)
      .order('nome');

    if (error) {
      setErro(error.message);
    } else {
      setContas((data ?? []) as Conta[]);
    }

    setCarregando(false);
  }

  useEffect(() => {
    void carregarContas();
  }, [session?.user?.id]);

  function limparFormulario() {
    setNome('');
    setTipo('corrente');
    setInstituicao('');
    setSaldo('0');
    setEditando(null);
    setFormularioAberto(false);
  }

  function editarConta(conta: Conta) {
    setNome(conta.nome);
    setTipo(conta.tipo);
    setInstituicao(conta.instituicao ?? '');
    setSaldo((conta.saldo_inicial_centavos / 100).toFixed(2));
    setEditando(conta.id);
    setFormularioAberto(true);
    setErro('');
  }

  async function salvarConta(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase || !session?.user) {
      setErro('Faça login para cadastrar uma conta.');
      return;
    }

    const valor = Number(saldo.replace(',', '.'));

    if (!nome.trim()) {
      setErro('Informe o nome da conta.');
      return;
    }

    if (!Number.isFinite(valor) || valor < 0) {
      setErro('Informe um saldo válido.');
      return;
    }

    setSalvando(true);
    setErro('');

    const dados = {
      nome: nome.trim(),
      tipo,
      instituicao: instituicao.trim() || null,
      saldo_inicial_centavos: Math.round(valor * 100),
    };

    const resultado = editando
      ? await supabase
          .from('contas')
          .update(dados)
          .eq('id', editando)
          .eq('user_id', session.user.id)
      : await supabase
          .from('contas')
          .insert({
            ...dados,
            user_id: session.user.id,
            ativo: true,
          });

    if (resultado.error) {
      setErro(resultado.error.message);
    } else {
      limparFormulario();
      await carregarContas();
    }

    setSalvando(false);
  }

  async function excluirConta(id: string) {
    if (!supabase || !session?.user) return;

    const confirmar = window.confirm(
      'Deseja realmente excluir esta conta?'
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from('contas')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', session.user.id);

    if (error) {
      setErro(error.message);
    } else {
      await carregarContas();
    }
  }

  return (
    <ScrollPage title="Contas" subtitle="Gerencie suas contas financeiras">
      <div className="space-y-5">
        <Button
          className="w-full"
          onClick={() => {
            limparFormulario();
            setFormularioAberto(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Nova conta
        </Button>

        {formularioAberto && (
          <form
            onSubmit={salvarConta}
            className="space-y-4 rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                {editando ? 'Editar conta' : 'Cadastrar conta'}
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={limparFormulario}
                aria-label="Fechar formulário"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Nome da conta</label>
              <input
                className="w-full rounded-xl border border-border bg-background p-3 text-sm"
                placeholder="Ex.: Minha conta Nubank"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Tipo de conta</label>
              <select
                className="w-full rounded-xl border border-border bg-background p-3 text-sm"
                value={tipo}
                onChange={(e) => setTipo(e.target.value as TipoConta)}
              >
                {tipos.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">
                Banco ou instituição
              </label>
              <input
                className="w-full rounded-xl border border-border bg-background p-3 text-sm"
                placeholder="Ex.: Nubank, Caixa, Banco do Brasil"
                value={instituicao}
                onChange={(e) => setInstituicao(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Saldo inicial (R$)</label>
              <input
                className="w-full rounded-xl border border-border bg-background p-3 text-sm"
                type="number"
                min="0"
                step="0.01"
                value={saldo}
                onChange={(e) => setSaldo(e.target.value)}
                required
              />
            </div>

            {erro && (
              <p className="text-sm text-destructive">{erro}</p>
            )}

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={limparFormulario}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={salvando}
              >
                {salvando ? 'Salvando...' : 'Salvar conta'}
              </Button>
            </div>
          </form>
        )}

        {erro && !formularioAberto && (
          <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
            {erro}
          </p>
        )}

        {carregando ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Carregando contas...
          </p>
        ) : contas.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center">
            <Receipt className="mx-auto mb-3 h-9 w-9 text-muted-foreground" />
            <h2 className="font-semibold">Nenhuma conta cadastrada</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Toque em Nova conta para começar.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="font-semibold">
              Minhas contas ({contas.length})
            </h2>

            {contas.map((conta) => (
              <div
                key={conta.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{conta.nome}</p>
                  <p className="text-xs text-muted-foreground">
                    {tipos.find((item) => item.value === conta.tipo)?.label}
                    {conta.instituicao
                      ? ` · ${conta.instituicao}`
                      : ''}
                  </p>
                  <p className="mt-2 font-semibold">
                    {moeda(conta.saldo_inicial_centavos)}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => editarConta(conta)}
                    aria-label="Editar conta"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => excluirConta(conta.id)}
                    aria-label="Excluir conta"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ScrollPage>
  );
}
