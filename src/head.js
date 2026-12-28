import { LANGS, ORIGIN, PATHS } from './routes.js';
import ca from './texts/ca.js';
import es from './texts/es.js';
import en from './texts/en.js';

const texts = { ca, es, en };
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Pone en la plantilla index.html el idioma, el título y los datos para buscadores y redes de cada página
export function writeHead(html, { lang, page, path }) {
  const { title, description, shareTitle = title, shareDescription = description } = texts[lang].meta[page];
  const others = Object.keys(LANGS).filter((other) => other !== lang);
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${ORIGIN}${path}">`,
    ...Object.keys(LANGS).map((code) => `<link rel="alternate" hreflang="${code}" href="${ORIGIN}${PATHS[code][page]}">`),
    `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${PATHS.es[page]}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${ORIGIN}${path}">`,
    `<meta property="og:locale" content="${LANGS[lang].locale}">`,
    ...others.map((code) => `<meta property="og:locale:alternate" content="${LANGS[code].locale}">`),
    `<meta property="og:title" content="${escape(shareTitle)}">`,
    `<meta property="og:description" content="${escape(shareDescription)}">`,
    `<meta property="og:image" content="${ORIGIN}/assets/img/nuria-ruiz.jpg">`,
  ].join('\n');
  return html.replace('<html lang="es">', `<html lang="${lang}">`).replace('<!--head-->', () => head);
}
