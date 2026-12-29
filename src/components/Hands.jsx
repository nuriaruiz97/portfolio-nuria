import { useEffect, useState } from 'react';
import robot from '../data/mano-robot.txt?raw';
import human from '../data/mano-humana.txt?raw';
import { useMotion } from '../hooks/useMotion.js';

const SIGNS = '01<>/{}[]()=+*#$%&;:';
const STEPS = 16;

const scramble = (text, step) =>
  step >= STEPS
    ? text
    : text.replace(/\S/g, (c) => (Math.random() < step / STEPS ? c : SIGNS[Math.floor(Math.random() * SIGNS.length)]));

// Mano robótica y mano humana en ASCII: se descifran al pasar el ratón
export default function Hands() {
  const motion = useMotion();
  const [step, setStep] = useState(STEPS); // STEPS = descifradas

  const decode = () => setStep((now) => (now < STEPS ? now : 1));

  useEffect(() => {
    if (step >= STEPS) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 65);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div className="hands" aria-hidden="true" onMouseEnter={motion ? decode : undefined}>
      <div className="ascii">
        <pre className="robot">{scramble(robot, step)}</pre>
        <pre className="human">{scramble(human, step)}</pre>
      </div>
    </div>
  );
}
