import { useRef } from 'react';
import Reveal from './Reveal.jsx';
import { useDrift } from '../hooks/useDrift.js';

// Foto en duotono que se desplaza un poco al hacer scroll. `caption`: texto vertical encima
export default function Photo({ caption, ...img }) {
  const ref = useRef(null);
  useDrift(ref);
  return (
    <Reveal className="photo" effect="wipe">
      <img ref={ref} {...img} />
      {caption && <span className="vertical" aria-hidden="true">{caption}</span>}
    </Reveal>
  );
}
