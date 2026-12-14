import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ScrollPage } from '@/features/navegacao/ScrollPage';

export default function NotFoundPage() {
  return (
    <ScrollPage title="Página não encontrada" leading="back">
      <p className="text-sm text-muted-foreground">O endereço que você abriu não existe neste app.</p>
      <Button asChild className="mt-5">
        <Link to="/">Ir para o início</Link>
      </Button>
    </ScrollPage>
  );
}
