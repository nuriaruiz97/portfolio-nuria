// Letras grandes hechas con caracteres, al estilo de los carteles de texto de los 90.
// El dibujo de cada letra está en data/ascii/letras.txt: una línea con la letra y siete con el dibujo
import source from './data/ascii/letras.txt?raw';

const ROWS = 7;
const lines = source.split(/\r?\n/);
const LETTERS = {};
for (let i = 0; i + ROWS < lines.length; i += ROWS + 1) LETTERS[lines[i]] = lines.slice(i + 1, i + 1 + ROWS);

// Tildes: dos filas encima de la letra
const MARKS = {
  '\u0301': ['   ##', '  ##'],
  '\u0300': ['  ##', '   ##'],
  '\u0303': [' ### ##', ''],
  '\u0308': [' ## ##', ''],
};

// Dibuja una palabra. Devuelve sus filas, todas del mismo ancho. `ink`: los caracteres con los que se rellena
export function drawWord(word, ink = '#') {
  const letters = [...word.toUpperCase().normalize('NFC')].map((letter) => {
    const [base, mark] = letter.normalize('NFD');
    const body = LETTERS[base];
    if (!body) throw new Error(`Falta la letra "${base}" en data/ascii/letras.txt`);
    if (mark && !MARKS[mark]) throw new Error(`Falta la tilde de "${letter}" en ascii.js`);
    return { mark: MARKS[mark], body, width: Math.max(...body.map((row) => row.length)) };
  });
  const marks = letters.some(({ mark }) => mark) ? [0, 1] : [];
  const rows = [
    ...marks.map((i) => letters.map(({ mark, width }) => (mark?.[i] ?? '').padEnd(width)).join(' ')),
    ...Array.from({ length: ROWS }, (_, i) => letters.map(({ body, width }) => body[i].padEnd(width)).join(' ')),
  ];
  let n = 0;
  return rows.map((row) => row.replace(/#/g, () => ink[n++ % ink.length]));
}

// Contorno de los bloques que van detrás de los caracteres, como trazado de SVG: una celda mide 1x1
export const drawBlocks = (rows) => rows.flatMap((row, y) =>
  [...row.matchAll(/\S+/g)].map(({ index, 0: run }) => `M${index} ${y}h${run.length}v1h-${run.length}z`)).join('');

// Asterisco de ocho puntas girado `degrees` grados, dibujado con caracteres
const INK = '@%#*+=:.';
export function drawBurst(degrees, cols = 46, rows = 25) {
  const turn = (degrees * Math.PI) / 180;
  const out = [];
  for (let r = 0; r < rows; r++) {
    let line = '';
    for (let c = 0; c < cols; c++) {
      const x = ((c + 0.5) / cols) * 2 - 1;
      const y = ((r + 0.5) / rows) * 2 - 1;
      const radius = Math.hypot(x, y);
      // Distancia a la punta más cercana: hay una cada 45 grados
      const angle = Math.atan2(y, x) - turn;
      const nearest = angle - Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);
      const off = Math.abs(Math.sin(nearest)) * radius;
      line += radius > 0.98 || off > 0.125 ? ' ' : INK[Math.min(INK.length - 1, Math.floor(radius * INK.length))];
    }
    out.push(line);
  }
  return out.join('\n');
}
