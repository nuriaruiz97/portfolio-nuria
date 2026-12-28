import { createContext, useContext } from 'react';
import { PATHS } from '../routes.js';
import ca from './ca.js';
import es from './es.js';
import en from './en.js';

export const texts = { ca, es, en };

export const TextContext = createContext(null);

// Textos y direcciones del idioma que se está viendo
export function useText() {
  const lang = useContext(TextContext);
  return { ...texts[lang], lang, paths: PATHS[lang] };
}
