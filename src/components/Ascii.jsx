import { useRef, useState } from 'react';
import portrait from '../data/ascii/retrato.txt?raw';
import portraitSmall from '../data/ascii/retrato-movil.txt?raw';
import { drawBlocks, drawBurst, drawWord } from '../ascii.js';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';
import { useText } from '../texts/index.js';

// Titular con letras hechas de bloques de caracteres. Los lectores de pantalla y los buscadores leen el texto normal.
// `ink`: caracteres del relleno; `cols` y `phoneCols`: ancho mínimo en columnas, para igualar tamaños entre titulares
const GAP = 5;
export function AsciiTitle({ text, ink, cols = 0, phoneCols = 0, glitch = false }) {
  const words = text.split(' ').map((word) => {
    const rows = drawWord(word, ink);
    return { word, rows, width: rows[0].length };
  });
  const all = words.reduce((sum, { width }) => sum + width + GAP, 0);
  const longest = Math.max(...words.map(({ width }) => width)) + 1;
  return (
    <span className="at" style={{ '--all': Math.max(all, cols), '--phone': Math.max(longest, phoneCols) }}>
      <span className="sr">{text}</span>
      <span className="at-row" aria-hidden="true">
        {words.map(({ word, rows, width }) => (
          <span key={word} className="at-word">
            <svg viewBox={`0 0 ${width} ${rows.length}`} preserveAspectRatio="none"><path d={drawBlocks(rows)} /></svg>
            <span className={glitch ? 'at-ink glitch' : 'at-ink'} data-text={glitch ? rows.join('\n') : undefined}>{rows.join('\n')}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

// Asterisco que gira al bajar la página: se vuelve a dibujar con caracteres en cada paso
export function AsciiBurst({ className = '' }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    const { top, bottom } = ref.current.getBoundingClientRect();
    if (top > window.innerHeight || bottom < 0) return;
    ref.current.firstChild.nodeValue = drawBurst(window.scrollY * 0.12);
  }, useMotion());
  return <pre ref={ref} className={`ab ${className}`} aria-hidden="true">{drawBurst(0)}</pre>;
}

// Ajedrezado de caracteres, que se desliza al bajar la página
const CELL = 8;
const checkRow = (start) => Array.from({ length: 44 }, (_, i) => ((i + start) % 2 ? ' ' : '#').repeat(CELL)).join('');
const CHECKS = [0, 0, 0, 1, 1, 1].map(checkRow).join('\n');

export function AsciiChecks({ className = '' }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    const { top, bottom } = ref.current.getBoundingClientRect();
    if (top > window.innerHeight || bottom < 0) return;
    // Va de carácter en carácter, como en una terminal
    const step = Math.round(top * 0.03) % (CELL * 2);
    ref.current.firstElementChild.style.translate = `${step - CELL * 2}ch`;
  }, useMotion());
  return <div ref={ref} className={`ac ${className}`} aria-hidden="true"><pre>{CHECKS}</pre></div>;
}

// Retrato en ASCII, con un botón para ver la foto original
export function AsciiPortrait() {
  const t = useText();
  const [photo, setPhoto] = useState(false);
  return (
    <div className={photo ? 'ap is-photo' : 'ap'}>
      <img src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" />
      <pre className="ap-big" aria-hidden="true">{portrait}</pre>
      <pre className="ap-small" aria-hidden="true">{portraitSmall}</pre>
      <button className="b90" type="button" onClick={() => setPhoto(!photo)}>{photo ? t.home.showAscii : t.home.showPhoto}</button>
    </div>
  );
}

// Título escrito con teclas dibujadas
export function AsciiKeys({ words }) {
  return (
    <h2 className="ak" aria-label={words.join(' ')}>
      {words.map((word) => (
        <span key={word} className="ak-word" aria-hidden="true">
          {[...word.toUpperCase()].map((letter, i) => (
            <span key={i} className="ak-key">{`.-----.\n|  ${letter}  |\n|     |\n'====='`}</span>
          ))}
        </span>
      ))}
    </h2>
  );
}
