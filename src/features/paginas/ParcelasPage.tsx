import { CreditCard } from 'lucide-react';
import { ScrollPage } from '@/features/navegacao/ScrollPage';
import { EmptyTab } from './EmptyTab';

export default function ParcelasPage() {
  return (
    <ScrollPage title="Parcelas" subtitle="Compras parceladas e parcelas futuras">
      <EmptyTab
        icon={CreditCard}
        title="Nenhuma compra parcelada"
        text="Aqui ficarão suas compras parceladas e o calendário das parcelas que ainda vão vencer."
      />
    </ScrollPage>
  );
}
