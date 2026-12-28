import { useEffect, useLayoutEffect, useState } from 'react';
import { findRoute, fromOldLink } from '../routes.js';
import { texts } from '../texts/index.js';

// Lee la dirección del navegador; si es un enlace antiguo con #, la cambia por la nueva
function readLocation() {
  const moved = fromOldLink(window.location.pathname, window.location.hash);
  if (moved) window.history.replaceState(null, '', moved);
  const { lang, page } = findRoute(window.location.pathname) ?? findRoute('/');
  return { lang, page, target: window.location.hash.slice(1), moved: Boolean(moved) };
}

// Enlace a otra página de la web que se puede abrir sin recargar
function internalLink(event) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = event.target.closest('a[href]');
  if (!link || link.target || link.hasAttribute('download') || link.origin !== window.location.origin) return null;
  if (!findRoute(link.pathname)) return null;
  // Dentro de la misma página, a un apartado: lo hace el navegador
  if (link.pathname === window.location.pathname && link.hash) return null;
  return link;
}

// `initial`: la página que trae escrita el HTML
export function useRoute(initial) {
  // `visit` cuenta los cambios de página; `scroll`, adónde ir: 'instant', 'smooth' o false (quedarse)
  const [route, setRoute] = useState({ ...initial, target: '', visit: 0, scroll: false });

  // Antes del primer pintado se atienden los enlaces antiguos y los que van a un apartado
  useLayoutEffect(() => {
    const first = readLocation();
    setRoute({ ...first, visit: 0, scroll: first.target || first.moved ? 'instant' : false });
    document.documentElement.classList.remove('loading');
  }, []);

  useEffect(() => {
    const go = (scrollFor) => {
      const next = readLocation();
      setRoute((now) => {
        const changed = next.page !== now.page;
        return { ...next, visit: now.visit + (changed ? 1 : 0), scroll: next.moved ? 'instant' : scrollFor(now, next) };
      });
    };
    const onClick = (event) => {
      const link = internalLink(event);
      if (!link) return;
      event.preventDefault();
      if (link.href !== window.location.href) window.history.pushState(null, '', link.href);
      // Al cambiar solo de idioma se sigue leyendo por donde se iba
      go((now, next) => {
        if (next.page !== now.page) return 'instant';
        return next.lang === now.lang ? 'smooth' : false;
      });
    };
    // Atrás y adelante: el navegador recuerda por dónde se iba
    const onPopState = () => go(() => false);
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useLayoutEffect(() => {
    if (!route.scroll) return;
    const target = route.target && document.getElementById(route.target);
    const behavior = route.scroll === 'instant' ? 'instant' : 'auto';
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [route]);

  // El resto de datos de la cabecera solo los leen buscadores y redes, en el HTML de cada página
  useEffect(() => {
    document.documentElement.lang = route.lang;
    document.title = texts[route.lang].meta[route.page].title;
  }, [route.lang, route.page]);

  return route;
}
