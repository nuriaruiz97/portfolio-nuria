import Reveal from './Reveal.jsx';

// Titular con glitch: una vez al entrar y al pasar el ratón. `text`: lo que se ve, para las capas de color
export function Glitch({ text, className = '', children = text, ...props }) {
  return (
    <Reveal effect="mask" className={`${className} glitch`} data-text={text} {...props}>
      {children}
    </Reveal>
  );
}

// Texto decorativo en contorno, cortado por la mitad. `size`: word o giant; `reveal`: entra animado
export function Ghost({ size, bottom, reveal, children }) {
  const Tag = reveal ? Reveal : 'div';
  return (
    <Tag className={`${size} ghost cut${bottom ? ' bottom' : ''}`} aria-hidden="true">
      <span>{children}</span>
    </Tag>
  );
}
