
// Foto en duotono. `caption`: texto vertical encima
export default function Photo({ caption, ...img }) {
  return (
    <div className="photo">
      <img {...img} />
      {caption && <span className="vertical" aria-hidden="true">{caption}</span>}
    </div>
  );
}
