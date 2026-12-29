import { useMemo, useRef } from 'react';
import { bulgeChecks, waveLine, waveLines } from '../warp.js';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

// Línea deformada, con glitch al pasar el ratón si `glitch`
function Line({ d, className = '', glitch }) {
  return (
    <g className={glitch ? `${className} warp-glitch` : className}>
      <path d={d} />
      {glitch && <><path className="slip-a" d={d} /><path className="slip-b" d={d} /></>}
    </g>
  );
}

// Titular de varias líneas onduladas. El texto de verdad va aparte, en el <h1>. `lines`: { text, size, className, glitch }
export function WarpTitle({ lines }) {
  const [width, height] = [880, 610];
  const key = lines.map(({ text }) => text).join('|');
  const paths = useMemo(() => waveLines(lines, { width, height, wave: 38 }), [key]);
  return (
    <svg className="warp-title" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      {lines.map(({ text, className, glitch }, i) => <Line key={text} d={paths[i]} className={className} glitch={glitch} />)}
    </svg>
  );
}

// Una sola línea ondulada, de lado a lado
export function WarpLine({ text }) {
  const [width, height] = [1360, 380];
  const d = useMemo(() => waveLine(text, { width, height, wave: 50 }), [text]);
  return (
    <svg className="warp-line" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <Line d={d} glitch />
    </svg>
  );
}

// Ajedrezado abombado: el bulto se desplaza al bajar la página.
// `panel` va detrás de la frase; `column` y `strip` repiten los cuadros en otros puntos de la portada
const BOARDS = {
  panel: {
    size: [1440, 600],
    bumps: (progress) => [
      { x: 1090 - progress * 300, y: 300, r: 350, force: 1.05 },
      { x: 330 + progress * 200, y: 470, r: 260, force: -0.6 },
    ],
  },
  column: {
    size: [80, 900],
    bumps: (progress) => [{ x: 40, y: 1000 - progress * 1100, r: 230, force: 0.7 }],
  },
  strip: {
    size: [1440, 120],
    bumps: (progress) => [{ x: 300 + progress * 840, y: 60, r: 230, force: 1 }],
  },
};
const draw = ({ size, bumps }, progress) => bulgeChecks(...size, 40, bumps(progress));

export function BulgeBoard({ shape = 'panel' }) {
  const ref = useRef(null);
  const board = BOARDS[shape];
  const resting = useMemo(() => draw(board, 0.5), [board]);
  useScrollFrame(() => {
    const { top, height } = ref.current.getBoundingClientRect();
    if (top > window.innerHeight || top + height < 0) return;
    const progress = (window.innerHeight - top) / (window.innerHeight + height);
    ref.current.firstElementChild.setAttribute('d', draw(board, progress));
  }, useMotion());
  return (
    <div className={`board board-${shape}`} aria-hidden="true">
      <svg ref={ref} viewBox={`0 0 ${board.size.join(' ')}`} preserveAspectRatio="xMidYMid slice">
        <path d={resting} />
      </svg>
    </div>
  );
}
