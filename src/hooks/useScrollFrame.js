import { useEffect, useEffectEvent } from 'react';

// Un solo requestAnimationFrame para todo lo que depende del scroll
const listeners = new Set();
let queued = false;

function requestFrame() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    listeners.forEach((listener) => listener());
  });
}

function subscribe(listener) {
  if (!listeners.size) {
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', requestFrame);
  }
  listeners.add(listener);
  requestFrame();
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    window.removeEventListener('scroll', requestFrame);
    window.removeEventListener('resize', requestFrame);
  };
}

// Llama a `callback` al hacer scroll o cambiar el tamaño de la ventana, mientras `enabled` sea true
export function useScrollFrame(callback, enabled = true) {
  const onFrame = useEffectEvent(callback);
  useEffect(() => (enabled ? subscribe(() => onFrame()) : undefined), [enabled]);
}
