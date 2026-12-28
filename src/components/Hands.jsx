import { useContext, useEffect, useRef, useState } from 'react';
import robot from '../data/mano-robot.txt?raw';
import human from '../data/mano-humana.txt?raw';
import { PageContext } from './Page.jsx';
import { useMotion } from '../hooks/useMotion.js';
import { useScrollFrame } from '../hooks/useScrollFrame.js';

const SIGNS = '01<>/{}[]()=+*#$%&;:';
const STEPS = 16;

const scramble = (text, step) =>
  step >= STEPS
    ? text
    : text.replace(/\S/g, (c) => (Math.random() < step / STEPS ? c : SIGNS[Math.floor(Math.random() * SIGNS.length)]));

// Mano robótica y mano humana en ASCII: se descifran al aparecer (y al pasar el ratón) y se acercan al bajar
export default function Hands() {
  const ref = useRef(null);
  const active = useContext(PageContext);
  const motion = useMotion();
  const [step, setStep] = useState(STEPS); // STEPS = descifradas
  const [decoded, setDecoded] = useState(false);

  if (decoded && !active) setDecoded(false); // se descifran en cada visita

  const decode = () => setStep((now) => (now < STEPS ? now : 1));

  useEffect(() => {
    if (step >= STEPS) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 65);
    return () => clearTimeout(timer);
  }, [step]);

  useScrollFrame(() => {
    const vh = window.innerHeight;
    const box = ref.current.getBoundingClientRect();
    if (!box.height || box.top >= vh || box.bottom <= 0) return;
    const far = Math.max(0, Math.min(1, (box.top + box.height / 2 - vh / 2) / (vh * 0.6)));
    ref.current.style.setProperty('--gap-x', (far * 14).toFixed(2));
    if (!decoded && box.top < vh * 0.8) {
      setDecoded(true);
      decode();
    }
  }, motion && active);

  return (
    <div className="hands" aria-hidden="true" ref={ref} onMouseEnter={motion ? decode : undefined}>
      <div className="ascii">
        <pre className="robot">{scramble(robot, step)}</pre>
        <pre className="human">{scramble(human, step)}</pre>
      </div>
    </div>
  );
}
