import { createBrowserRouter } from 'react-router-dom';
import { LoginPage } from '@/features/auth/LoginPage';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { AppShell } from '@/features/navegacao/AppShell';
import ConfiguracoesPage from '@/features/paginas/ConfiguracoesPage';
import ContasPage from '@/features/paginas/ContasPage';
import DetalheExemploPage from '@/features/paginas/DetalheExemploPage';
import DividasPage from '@/features/paginas/DividasPage';
import HistoricoPage from '@/features/paginas/HistoricoPage';
import InicioPage from '@/features/paginas/InicioPage';
import NotFoundPage from '@/features/paginas/NotFoundPage';
import ParcelasPage from '@/features/paginas/ParcelasPage';

export const router = createBrowserRouter([
  { path: '/entrar', element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <InicioPage /> },
          { path: 'contas', element: <ContasPage /> },
          { path: 'dividas', element: <DividasPage /> },
          { path: 'dividas/exemplo', element: <DetalheExemploPage /> },
          { path: 'parcelas', element: <ParcelasPage /> },
          { path: 'historico', element: <HistoricoPage /> },
          { path: 'configuracoes', element: <ConfiguracoesPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
