import { useMotion } from './useMotion.js';
import { useScrollFrame } from './useScrollFrame.js';

// Desplaza una imagen dentro de su contenedor según lo cerca que está del centro de la pantalla
export function useDrift(ref) {
  useScrollFrame(() => {
    const vh = window.innerHeight;
    const box = ref.current.parentNode.getBoundingClientRect();
    if (!box.height || box.bottom < 0 || box.top > vh) return;
    const k = Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / vh));
    ref.current.style.setProperty('--py', `${(-k * box.height * 0.065).toFixed(1)}px`);
  }, useMotion());
}
