import { Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { EmptyTab } from './EmptyTab';

export default function DividasPage() {
  return (
    <ScrollPage title="Dívidas" subtitle="Quem você deve e quanto falta">
      <EmptyTab
        icon={Landmark}
        title="Nenhuma dívida cadastrada"
        text="Aqui ficarão suas dívidas, com credor, parcelas e quanto já foi pago."
      >
        <Button asChild variant="outline" size="sm">
          <Link to="/dividas/exemplo">Abrir tela de exemplo</Link>
        </Button>
      </EmptyTab>
    </ScrollPage>
  );
}
