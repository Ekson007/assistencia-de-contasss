import { Receipt } from 'lucide-react';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { EmptyTab } from './EmptyTab';

export default function ContasPage() {
  return (
    <ScrollPage title="Contas" subtitle="A pagar e pagas">
      <EmptyTab
        icon={Receipt}
        title="Nenhuma conta por aqui ainda"
        text="Aqui ficarão as contas a pagar e as já pagas, com vencimento e pagamento parcial ou total."
      />
    </ScrollPage>
  );
}
