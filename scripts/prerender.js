// Escribe en dist/ el HTML de cada página en cada idioma, para que se abran directamente
// y buscadores y redes las lean sin ejecutar JavaScript. También el mapa del sitio.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { LANGS, ORIGIN, PATHS, ROUTES, render, texts, writeHead } from '../.ssr/entry-server.js';

// Los tres idiomas tienen que tener los mismos textos: si falta alguno, no se publica
function compare(base, other, where) {
  if (typeof base !== typeof other) throw new Error(`Falta o sobra un texto en ${where}`);
  if (typeof base !== 'object') return;
  for (const key of new Set([...Object.keys(base), ...Object.keys(other)])) {
    if (where.endsWith('howIWork')) continue; // cada idioma usa las palabras que necesita
    compare(base[key], other[key], `${where}.${key}`);
  }
}
for (const lang of Object.keys(LANGS)) compare(texts.es, texts[lang], lang);

const template = readFileSync('dist/index.html', 'utf8');
for (const mark of ['<!--head-->', '<!--app-->', '<html lang="es">']) {
  if (!template.includes(mark)) throw new Error(`Falta ${mark} en index.html`);
}

// "/ca/" se guarda en ca/index.html y "/ca/projectes" en ca/projectes.html
for (const route of ROUTES) {
  const file = `dist${route.path.endsWith('/') ? `${route.path}index` : route.path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, writeHead(template, route).replace('<!--app-->', () => render(route)));
}

const urls = ROUTES.map(({ page, path }) => `  <url>
    <loc>${ORIGIN}${path}</loc>
${Object.keys(LANGS).map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${ORIGIN}${PATHS[lang][page]}"/>`).join('\n')}
  </url>`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);

rmSync('.ssr', { recursive: true });
