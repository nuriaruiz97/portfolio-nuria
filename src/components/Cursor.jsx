import { useEffect, useRef, useState } from 'react';
import { useMotion, useMouse } from '../hooks/useMotion.js';
import { useT } from '../i18n/index.jsx';

// Qué enseña el aro según lo que hay debajo; gana la primera coincidencia
const STATES = [
  ['.pj-view, .pj-phone', 'is-label', 'Scroll'],
  ['.hx, .card', 'is-label', 'Ver'],
  ['.btn, .pj-link', 'is-link is-btn'],
  ['a, button, summary', 'is-link'],
];
const NONE = [];

// Cursor personalizado: solo con ratón y sin "reducir movimiento"
export default function Cursor() {
  const motion = useMotion();
  const mouse = useMouse();
  return motion && mouse ? <CursorDot /> : null;
}

function CursorDot() {
  const t = useT();
  const dot = useRef(null);
  const ring = useRef(null);
  const [state, setState] = useState(NONE);
  const [down, setDown] = useState(false);
  const [, kind, label = ''] = state;

  useEffect(() => {
    const root = document.documentElement;
    const controller = new AbortController();
    const { signal } = controller;
    const pointer = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    root.classList.add('has-cursor', 'cur-hidden');

    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      root.classList.remove('cur-hidden');
      dot.current.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0)`;
      setState(STATES.find(([selector]) => e.target.closest(selector)) ?? NONE);
    }, { passive: true, signal });
    document.addEventListener('mouseleave', () => root.classList.add('cur-hidden'), { signal });
    window.addEventListener('mousedown', () => setDown(true), { signal });
    window.addEventListener('mouseup', () => setDown(false), { signal });

    // El aro sigue al punto con un poco de retraso
    let frame = requestAnimationFrame(function follow() {
      trail.x += (pointer.x - trail.x) * 0.18;
      trail.y += (pointer.y - trail.y) * 0.18;
      ring.current.style.transform = `translate3d(${trail.x.toFixed(1)}px,${trail.y.toFixed(1)}px,0)`;
      frame = requestAnimationFrame(follow);
    });

    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      root.classList.remove('has-cursor', 'cur-hidden');
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
      <div ref={ring} className={['cur-ring', kind, down && 'is-down'].filter(Boolean).join(' ')} aria-hidden="true">
        <span>{label && t(label)}</span>
      </div>
    </>
  );
}
