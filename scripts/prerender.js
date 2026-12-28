// Escribe el contenido de la web dentro del HTML, para que buscadores y redes lo lean
// sin ejecutar JavaScript. Hace una página por idioma: dist/, dist/ca/ y dist/en/
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { LANGS, missing, render, translate } from '../.ssr/entry-server.js';

const SITE = 'https://nuriaruizfont.com/';
const mark = '<!--app-->';
const html = readFileSync('dist/index.html', 'utf8');
if (!html.includes(mark)) throw new Error(`Falta ${mark} en dist/index.html`);

const address = (code) => SITE + (code === 'es' ? '' : `${code}/`);
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Dice a los buscadores qué dirección corresponde a cada idioma
const alternates = [...LANGS.map(({ code }) => [code, code]), ['x-default', 'es']]
  .map(([hreflang, code]) => `<link rel="alternate" hreflang="${hreflang}" href="${address(code)}">`);

for (const { code } of LANGS) {
  const links = [`<link rel="canonical" href="${address(code)}">`, ...alternates].join('\n');
  let page = html
    .replace('<html lang="es">', `<html lang="${code}">`)
    .replace(/<title>(.*?)<\/title>/, (_, text) => `<title>${escape(translate(code, text))}</title>`)
    .replace(/(<meta (?:name="description"|property="og:(?:title|description)") content=")(.*?)"/g, (_, start, text) => `${start}${escape(translate(code, text))}"`)
    .replace('</head>', () => `${links}\n</head>`);
  if (code !== 'es') page = page.replaceAll('"./assets/', '"../assets/');

  const folder = code === 'es' ? 'dist' : `dist/${code}`;
  mkdirSync(folder, { recursive: true });
  writeFileSync(`${folder}/index.html`, page.replace(mark, () => render(code)));
}

// La web se publica igualmente, con esos textos en castellano
for (const text of missing) console.log(`::warning::Falta traducir en src/i18n/${text}`);
rmSync('.ssr', { recursive: true });
