import { createContext, useContext } from 'react';
import ca from './ca.js';
import en from './en.js';

// La web se escribe en castellano y cada idioma traduce esos textos en su archivo (ca.js y en.js).
// Cada uno tiene su propia dirección: / (castellano), /ca/ y /en/
export const LANGS = [
  { code: 'es', name: 'Castellano' },
  { code: 'ca', name: 'Català' },
  { code: 'en', name: 'English' },
];
const TEXTS = { ca, en };

// Textos sin traducir: scripts/prerender.js avisa de ellos al construir
export const missing = new Set();

export const LangContext = createContext('es');
export const useLang = () => useContext(LangContext);

// Traduce un texto; si falta la traducción, lo deja en castellano.
// `same`: puede ser igual en todos los idiomas (nombres propios, tecnologías) y no hace falta avisar
export function translate(lang, text, { same } = {}) {
  if (lang === 'es') return text;
  const found = TEXTS[lang][text];
  if (found === undefined && !same) missing.add(`${lang}: ${text}`);
  return found ?? text;
}

export function useT() {
  const lang = useLang();
  return (text, options) => translate(lang, text, options);
}

export const langFromPath = (path) => path.match(/\/(ca|en)\/(?:index\.html)?$/)?.[1] ?? 'es';

// Camino hasta la raíz de la web: las versiones traducidas están una carpeta más abajo
const rootOf = (lang) => (lang === 'es' ? '' : '../');

// Dirección de un archivo de public/; las direcciones completas (https://...) no cambian
export function useFile() {
  const lang = useLang();
  return (path) => (/^https?:/.test(path) ? path : rootOf(lang) + path);
}

// Dirección de la web en otro idioma, vista desde el actual
export const langHref = (from, to) => (rootOf(from) + (to === 'es' ? '' : `${to}/`)) || './';
