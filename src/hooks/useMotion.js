import { useSyncExternalStore } from 'react';

function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// true si se puede animar: la persona no ha pedido "reducir movimiento"
export const useMotion = () => useMedia('(prefers-reduced-motion: no-preference)');

// true si se usa ratón
export const useMouse = () => useMedia('(hover: hover) and (pointer: fine)');
