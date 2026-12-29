// Piezas del banner de LinkedIn

// Asterisco de ocho puntas
export function Burst({ className = '' }) {
  return (
    <svg className={`burst ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0V100M0 50H100M14.6 14.6 85.4 85.4M85.4 14.6 14.6 85.4" fill="none" stroke="currentColor" strokeWidth="11.5" />
    </svg>
  );
}

// Ajedrezado de dos filas, del color del texto
export function Checks({ className = '' }) {
  return <div className={`checks ${className}`} aria-hidden="true" />;
}
