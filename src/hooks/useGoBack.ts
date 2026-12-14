import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/** Volta no histórico; se a tela foi aberta direto (sem histórico), vai para `fallback`. */
export function useGoBack(fallback = '/') {
  const navigate = useNavigate();
  return useCallback(() => {
    const state = window.history.state as { idx?: number } | null;
    if (state && typeof state.idx === 'number' && state.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  }, [navigate, fallback]);
}
