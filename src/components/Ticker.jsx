import { useEffect, useRef } from 'react';
import { Burst } from './Banner.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';
import { useText } from '../texts/index.js';

// Cinta de palabras: se acelera al hacer scroll. Va repetida para que el bucle no se note
export default function Ticker() {
  const { ticker } = useText().home;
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
        {[...ticker, ...ticker].map((word, i) => (
          <span key={i}>
            {word}
            <Burst />
          </span>
        ))}
      </div>
    </div>
  );
}
