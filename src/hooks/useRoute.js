import { useEffect, useLayoutEffect, useState } from 'react';

const PAGES = ['inicio', 'proyectos', 'curriculum'];

// "#proyectos" abre esa página; "#proyecto-talauto" abre la página que lo contiene y baja hasta él.
// Devuelve null si el enlace no cambia de página (saltar al contenido).
function readHash() {
  const hash = window.location.hash.slice(1) || 'inicio';
  if (PAGES.includes(hash)) return { page: hash, target: null };
  const element = document.getElementById(hash);
  const host = element?.closest('.page');
  if (element && !host) return null;
  return host ? { page: host.id.slice(2), target: hash } : { page: 'inicio', target: null };
}

export function useRoute() {
  // `visit` cuenta los cambios de página; `jump`, si hay que ir directo o deslizarse
  const [route, setRoute] = useState({ page: 'inicio', target: null, visit: 0, jump: true });

  // Antes del primer pintado se abre la página que pide la dirección
  useLayoutEffect(() => {
    const first = readHash();
    if (first) setRoute({ ...first, visit: 0, jump: true });
    document.documentElement.classList.remove('loading');
  }, []);

  useEffect(() => {
    const onChange = () => {
      const next = readHash();
      if (!next) return;
      setRoute((now) => {
        const jump = next.page !== now.page;
        return { ...next, visit: now.visit + (jump ? 1 : 0), jump };
      });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useLayoutEffect(() => {
    if (route.target) document.getElementById(route.target).scrollIntoView(route.jump ? { behavior: 'instant' } : undefined);
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  return route;
}
