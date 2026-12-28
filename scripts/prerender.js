// Escribe el contenido de la web dentro de dist/index.html, para que buscadores
// y redes lo lean sin ejecutar JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { render } from '../.ssr/entry-server.js';

const file = 'dist/index.html';
const mark = '<!--app-->';
const html = readFileSync(file, 'utf8');
if (!html.includes(mark)) throw new Error(`Falta ${mark} en ${file}`);

writeFileSync(file, html.replace(mark, () => render()));
rmSync('.ssr', { recursive: true });
