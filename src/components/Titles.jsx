// Titular con glitch al pasar el ratón. `text`: lo que se ve, para las capas de color
export function Glitch({ as: Tag = 'div', text, className = '', children = text, ...props }) {
  return (
    <Tag className={`${className} glitch`} data-text={text} {...props}>
      {children}
    </Tag>
  );
}

// Texto decorativo en contorno, cortado por la mitad. `size`: word o giant
export function Ghost({ size, bottom, children }) {
  return (
    <div className={`${size} ghost cut${bottom ? ' bottom' : ''}`} aria-hidden="true">
      <span>{children}</span>
    </div>
  );
}
