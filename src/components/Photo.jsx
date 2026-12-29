import Reveal from './Reveal.jsx';

// Foto en duotono. `caption`: texto vertical encima
export default function Photo({ caption, ...img }) {
  return (
    <Reveal className="photo" effect="wipe">
      <img {...img} />
      {caption && <span className="vertical" aria-hidden="true">{caption}</span>}
    </Reveal>
  );
}
