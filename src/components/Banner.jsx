import { useRef } from 'react';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

// Piezas del banner de LinkedIn. La tercera, la cuadrícula fina, es la clase .grid de styles.css

// Asterisco de ocho puntas; `spin`: gira al hacer scroll
export function Burst({ spin, className = '' }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    ref.current.style.rotate = `${(window.scrollY * 0.12).toFixed(1)}deg`;
  }, useMotion() && Boolean(spin));

  return (
    <svg ref={ref} className={`burst ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0V100M0 50H100M14.6 14.6 85.4 85.4M85.4 14.6 14.6 85.4" fill="none" stroke="currentColor" strokeWidth="11.5" />
    </svg>
  );
}

// Ajedrezado de dos filas, del color del texto, que se desliza al hacer scroll
export function Checks({ className = '' }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    const { top, height } = ref.current.getBoundingClientRect();
    if (!height || top > window.innerHeight || top + height < 0) return;
    ref.current.style.backgroundPositionX = `${(-top * 0.15).toFixed(1)}px`;
  }, useMotion());

  return <div ref={ref} className={`checks ${className}`} aria-hidden="true" />;
}
