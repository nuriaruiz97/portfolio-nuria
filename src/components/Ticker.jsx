import { Burst } from './Banner.jsx';
import { useText } from '../texts/index.js';

// Cinta de palabras en bucle. Va cuatro veces: el bucle avanza una y las otras tres llenan la pantalla.
// Se para al pasar el ratón y si la persona ha pedido reducir el movimiento
export default function Ticker() {
  const { ticker } = useText().home;
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...ticker, ...ticker, ...ticker, ...ticker].map((word, i) => (
          <span key={i}>
            {word}
            <Burst />
          </span>
        ))}
      </div>
    </div>
  );
}
