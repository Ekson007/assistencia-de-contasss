import { useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { tabIndexOf } from '@/app/navigation';

/**
 * Direção da transição entre telas: +1 entra pela direita, -1 pela esquerda, 0 = só fade.
 * Entre abas segue a ordem da barra; em telas internas, avançar = +1 e voltar = -1.
 */
export function useNavDirection(enabled: boolean): number {
  const { pathname } = useLocation();
  const navType = useNavigationType();
  const prevPath = useRef(pathname);
  const direction = useRef(0);

  if (prevPath.current !== pathname) {
    const from = tabIndexOf(prevPath.current);
    const to = tabIndexOf(pathname);
    if (from !== -1 && to !== -1) direction.current = Math.sign(to - from);
    else direction.current = navType === 'POP' ? -1 : 1;
    prevPath.current = pathname;
  }
  return enabled ? direction.current : 0;
}
