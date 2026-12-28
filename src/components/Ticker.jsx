import { useEffect, useRef } from 'react';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

const WORDS = ['UI Developer', 'Frontend', 'UX/UI Design', 'Figma → código', 'Astro', 'React', 'Accesibilidad', 'SEO técnico', 'Pixel perfect'];

// Cinta de palabras: se acelera al hacer scroll. Va repetida para que el bucle no se note
export default function Ticker() {
  const ref = useRef(null);
  const lastY = useRef(0);
  const timer = useRef(0);

  useScrollFrame(() => {
    const tape = ref.current.getAnimations?.()[0];
    const boost = Math.min(Math.abs(window.scrollY - lastY.current) / 12, 5);
    lastY.current = window.scrollY;
    if (!tape) return;
    tape.playbackRate = 1 + boost;
    clearTimeout(timer.current);
    if (boost > 0) timer.current = setTimeout(() => { tape.playbackRate = 1; }, 180);
  }, useMotion());

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" ref={ref}>
        {[...WORDS, ...WORDS].map((word, i) => (
          <span key={i}>
            {word}
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0C54 36 64 46 100 50 64 54 54 64 50 100 46 64 36 54 0 50 36 46 46 36 50 0Z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
