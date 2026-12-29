// Letras y ajedrezado deformados. Todo son trazados de SVG calculados aquí, sin imágenes.
// data/letras-archivo.json: el contorno de cada letra de Archivo (la más ancha y gruesa), con la altura de una mayúscula = 1000.
// Archivo es de Omnibus-Type, con licencia SIL Open Font 1.1
import letters from './data/letras-archivo.json';

const TRACKING = -10;
const PIECES = 5; // trozos en los que se parte cada recta para que pueda curvarse

const between = (a, b, t) => a + (b - a) * t;
const n = (value) => +value.toFixed(1);

// Contornos de una línea de texto: listas de curvas [x0, y0, cx, cy, x1, y1]
function outline(text) {
  let left = 0;
  const contours = [];
  for (const letter of text.toUpperCase()) {
    if (!letters[letter]) throw new Error(`Falta la letra "${letter}" en data/letras-archivo.json`);
    const [width, ...paths] = letters[letter];
    for (const path of paths) {
      const tokens = path.split(' ');
      let [x, y] = [left + +tokens[0], +tokens[1]];
      const start = [x, y];
      const curves = [];
      const line = (toX, toY) => {
        for (let i = 0; i < PIECES; i++) {
          const at = (t) => [between(x, toX, t), between(y, toY, t)];
          curves.push([...at(i / PIECES), ...at((i + 0.5) / PIECES), ...at((i + 1) / PIECES)]);
        }
        [x, y] = [toX, toY];
      };
      for (let i = 2; i < tokens.length;) {
        if (tokens[i] === 'L') {
          line(left + +tokens[i + 1], +tokens[i + 2]);
          i += 3;
        } else {
          const [cx, cy, toX, toY] = tokens.slice(i + 1, i + 5).map(Number);
          curves.push([x, y, left + cx, cy, left + toX, toY]);
          [x, y] = [left + toX, toY];
          i += 5;
        }
      }
      if (x !== start[0] || y !== start[1]) line(...start);
      contours.push(curves);
    }
    left += width + TRACKING;
  }
  return contours;
}

// Encaja una línea de texto entre dos curvas, `top` y `bottom`, de lado a lado de `width`
function fit(text, width, top, bottom) {
  const contours = outline(text);
  const xs = contours.flat().flatMap(([x0, , , , x1]) => [x0, x1]);
  const min = Math.min(...xs);
  const size = Math.max(...xs) - min;
  const place = (x, y) => {
    const u = (x - min) / size;
    return `${n(u * width)} ${n(between(top(u), bottom(u), y / 1000))}`;
  };
  return contours.map((curves) =>
    `M${place(curves[0][0], curves[0][1])}${curves.map(([, , cx, cy, x, y]) => `Q${place(cx, cy)} ${place(x, y)}`).join('')}Z`).join('');
}

// Varias líneas que comparten una misma onda. `lines`: { text, size }, con el alto relativo de cada una
export function waveLines(lines, { width, height, wave }) {
  const total = lines.reduce((sum, { size }) => sum + size, 0);
  let done = 0;
  const edges = [0, ...lines.map(({ size }) => (done += size) / total)].map((at, i) => {
    // Los bordes de arriba y de abajo quedan rectos
    const swell = wave * Math.sin((Math.PI * i) / lines.length);
    return (u) => at * height + swell * Math.sin(2 * Math.PI * (u * 0.95 + 0.05 + i * 0.1));
  });
  return lines.map(({ text }, i) => {
    // Sitio para la tilde, si la línea lleva alguna
    const accent = /[ÀÁÈÉÍÏÒÓÚÜÑ]/i.test(text);
    const gap = height * (i === 0 ? accent && 0.13 : accent ? 0.08 : 0.024);
    return fit(text, width, (u) => edges[i](u) + gap, edges[i + 1]);
  });
}

// Una sola línea con los bordes ondulados
export const waveLine = (text, { width, height, wave }) => fit(
  text,
  width,
  (u) => wave * (1 + Math.sin(2 * Math.PI * u)),
  (u) => height - wave * (1 - Math.sin(2 * Math.PI * u + 2.4)),
);

// Ajedrezado con bultos. `bumps`: { x, y, r, force }; la fuerza negativa hunde
export function bulgeChecks(width, height, cell, bumps) {
  const push = (x, y) => {
    let [px, py] = [x, y];
    for (const { x: bx, y: by, r, force } of bumps) {
      const [dx, dy] = [x - bx, y - by];
      const distance = Math.hypot(dx, dy);
      if (distance >= r) continue;
      const k = force * Math.cos((Math.PI * distance) / r / 2) ** 2;
      px += dx * k;
      py += dy * k;
    }
    return `${Math.round(px)} ${Math.round(py)}`;
  };
  let path = '';
  for (let row = -1; row <= height / cell; row++) {
    for (let col = -1; col <= width / cell; col++) {
      if ((row + col) % 2) continue;
      const [x, y] = [col * cell, row * cell];
      const near = bumps.some((b) => Math.hypot(x + cell / 2 - b.x, y + cell / 2 - b.y) < b.r + cell);
      const steps = near ? 4 : 1;
      const points = [];
      for (let i = 0; i < steps; i++) points.push(push(x + (cell * i) / steps, y));
      for (let i = 0; i < steps; i++) points.push(push(x + cell, y + (cell * i) / steps));
      for (let i = 0; i < steps; i++) points.push(push(x + cell - (cell * i) / steps, y + cell));
      for (let i = 0; i < steps; i++) points.push(push(x, y + cell - (cell * i) / steps));
      path += `M${points.join('L')}Z`;
    }
  }
  return path;
}
