import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PageContext } from './Page.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

const EFFECTS = { mask: 'rv-t', wipe: 'rv-w', stamp: 'rv-s', key: 'rv-k' };
const ShownContext = createContext(false);

// Elemento que entra animado cuando aparece en pantalla.
// `effect`: mask (máscara), wipe (barrido), stamp (sello), key (tecla) o, sin él, una subida.
export default function Reveal({ as: Tag = 'div', effect, className = '', children, ...props }) {
  const ref = useRef(null);
  const active = useContext(PageContext);
  const motion = useMotion();
  const [shown, setShown] = useState(false);

  if (shown && !active) setShown(false); // al salir de la página se prepara para la próxima visita

  // Los hermanos que aparecen juntos entran escalonados
  useLayoutEffect(() => {
    const siblings = [...ref.current.parentNode.children].filter((el) => el.classList.contains('rv'));
    const order = Math.min(siblings.indexOf(ref.current), 10);
    ref.current.style.setProperty('--d', `${order * (effect === 'key' ? 55 : 70)}ms`);
  }, [effect]);

  // Se mide la posición a mano: un observador no ve los elementos ocultos con clip-path
  useScrollFrame(() => {
    const vh = window.innerHeight;
    const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
    const line = window.scrollY < vh * 0.1 ? vh : vh * 0.92; // arriba del todo, lo visible entra sin esperar
    const box = ref.current.getBoundingClientRect();
    if (box.width > 0 && (box.top < line || atEnd)) setShown(true);
  }, motion && active && !shown);

  const classes = [className, 'rv', EFFECTS[effect], shown && 'in'].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={classes} {...props}>
      <ShownContext value={shown}>{children}</ShownContext>
    </Tag>
  );
}

// Cifra que cuenta desde cero cuando entra el Reveal que la contiene
export function CountUp({ children: end }) {
  const shown = useContext(ShownContext);
  const [text, setText] = useState(end);

  useEffect(() => {
    if (!shown) return undefined;
    const total = parseInt(end.replace(/\D/g, ''), 10);
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const k = Math.min(Math.max((now - start) / 900, 0), 1);
      setText(k < 1 ? end.replace(/\d+/, Math.round(total * (1 - (1 - k) ** 3))) : end);
      if (k < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [shown, end]);

  return text;
}
