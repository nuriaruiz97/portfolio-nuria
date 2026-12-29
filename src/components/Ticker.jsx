import { useState } from 'react';
import { Burst } from './Banner.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useText } from '../texts/index.js';

// Cinta de palabras en bucle. Va cuatro veces: el bucle avanza una y las otras tres llenan la pantalla.
// Es un botón: se para y se reanuda al tocarla. También se para con el ratón encima, y no se mueve si se ha pedido reducir el movimiento
export default function Ticker() {
  const { ticker, stopTicker } = useText().home;
  const motion = useMotion();
  const [stopped, setStopped] = useState(false);
  return (
    <button className={stopped ? 'ticker is-stopped' : 'ticker'} type="button" disabled={!motion} aria-label={stopTicker} aria-pressed={stopped} onClick={() => setStopped(!stopped)}>
      <span className="ticker-track" aria-hidden="true">
        {[...ticker, ...ticker, ...ticker, ...ticker].map((word, i) => (
          <span key={i}>
            {word}
            <Burst />
          </span>
        ))}
      </span>
    </button>
  );
}
