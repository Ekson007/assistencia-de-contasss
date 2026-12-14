import { History } from 'lucide-react';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { EmptyTab } from './EmptyTab';

export default function HistoricoPage() {
  return (
    <ScrollPage title="Histórico" subtitle="Todas as movimentações">
      <EmptyTab
        icon={History}
        title="Sem movimentações"
        text="Pagamentos e estornos ficam registrados aqui de forma permanente, sem poderem ser apagados."
      />
    </ScrollPage>
  );
}
