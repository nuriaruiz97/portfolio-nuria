// Direcciones de la web: una página real por idioma. Para cambiar una, basta con cambiarla aquí
export const ORIGIN = 'https://nuriaruizfont.com';

export const LANGS = {
  ca: { name: 'Català', locale: 'ca_ES' },
  es: { name: 'Castellano', locale: 'es_ES' },
  en: { name: 'English', locale: 'en_GB' },
};

export const PATHS = {
  ca: { inicio: '/ca/', proyectos: '/ca/projectes', curriculum: '/ca/curriculum' },
  es: { inicio: '/', proyectos: '/proyectos', curriculum: '/curriculum' },
  en: { inicio: '/en/', proyectos: '/en/projects', curriculum: '/en/cv' },
};

export const ROUTES = Object.entries(PATHS).flatMap(([lang, pages]) =>
  Object.entries(pages).map(([page, path]) => ({ lang, page, path })));

const clean = (path) => path.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '');

// Página e idioma de una dirección, o undefined si no es de la web
export const findRoute = (pathname) => ROUTES.find(({ path }) => clean(path) === clean(pathname));

// Antes todo estaba en "/": los enlaces compartidos como "/#curriculum" o "/#proyecto-talauto" siguen valiendo.
// Devuelve la dirección nueva, o null si no es un enlace antiguo
export function fromOldLink(pathname, hash) {
  if (pathname !== '/') return null;
  if (hash === '#inicio') return '/';
  if (hash === '#proyectos' || hash === '#curriculum') return `/${hash.slice(1)}`;
  if (hash.startsWith('#proyecto-') || hash === '#rediseno-nuclio') return `/proyectos${hash}`;
  return null;
}
