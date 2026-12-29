import { Burst } from './Banner.jsx';
import { useText } from '../texts/index.js';

// Cinta de palabras, quieta. Va repetida para llenar el ancho de la pantalla
export default function Ticker() {
  const { ticker } = useText().home;
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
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
