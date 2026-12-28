import { createContext } from 'react';

// Dice a las animaciones si su página está abierta: cada página vuelve a presentarse al abrirla
export const PageContext = createContext(true);

// Las tres páginas están siempre en el HTML, para que los buscadores las lean enteras
export default function Page({ name, current, children }) {
  const active = name === current;
  return (
    <section className={active ? 'page active' : 'page'} id={`p-${name}`}>
      <PageContext value={active}>{children}</PageContext>
    </section>
  );
}
