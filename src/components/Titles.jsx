import { useRef } from 'react';
import Reveal from './Reveal.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

// Titular con glitch. `loop`: se repite cada 10 s; `text`: lo que se ve, para las capas de color
export function Glitch({ text, loop, className = '', children = text, ...props }) {
  return (
    <Reveal effect="mask" className={`${className} glitch${loop ? ' loop' : ''}`} data-text={text} {...props}>
      {children}
    </Reveal>
  );
}

// Texto decorativo en contorno, cortado por la mitad, que se desplaza al hacer scroll.
// `size`: word o giant; `reveal`: entra animado
export function Ghost({ size, bottom, reveal, children }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    if (!ref.current.offsetParent) return;
    const x = -Math.min(window.scrollY, window.innerHeight) * 0.18;
    ref.current.style.setProperty('--px', `${x.toFixed(1)}px`);
  }, useMotion());

  const Tag = reveal ? Reveal : 'div';
  return (
    <Tag className={`${size} ghost cut${bottom ? ' bottom' : ''}`} aria-hidden="true">
      <span ref={ref}>{children}</span>
    </Tag>
  );
}
