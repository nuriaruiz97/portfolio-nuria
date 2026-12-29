import { useRef } from 'react';
import { Burst } from './Banner.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';
import { useText } from '../texts/index.js';

// Cinta de palabras: solo se mueve al hacer scroll. Va repetida para llenar el ancho de la pantalla
export default function Ticker() {
  const { ticker } = useText().home;
  const ref = useRef(null);

  useScrollFrame(() => {
    const half = ref.current.scrollWidth / 2;
    ref.current.style.transform = `translateX(${(-(window.scrollY * 0.4) % half).toFixed(1)}px)`;
  }, useMotion());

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
