// Titular con glitch al pasar el ratón. `text`: lo que se ve, para las capas de color
export function Glitch({ as: Tag = 'div', text, className = '', children = text, ...props }) {
  return (
    <Tag className={`${className} glitch`} data-text={text} {...props}>
      {children}
    </Tag>
  );
}
