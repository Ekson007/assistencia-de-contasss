import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isSupabaseConfigured } from '@/lib/supabase';
import { useAuth } from './AuthProvider';

/**
 * Com o Supabase configurado, exige login.
 * Sem configuração (ainda não há banco nem dados), mostra o app em modo de visualização.
 * A proteção real dos dados é feita por RLS no banco, não por esta tela.
 */
export function ProtectedRoute() {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (!isSupabaseConfigured) return <Outlet />;
  if (loading) {
    return (
      <div className="flex h-dvh items-center justify-center text-sm text-muted-foreground" role="status">
        Carregando…
      </div>
    );
  }
  if (!session) return <Navigate to="/entrar" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
