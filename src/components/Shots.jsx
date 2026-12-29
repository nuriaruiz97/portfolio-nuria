import Reveal from './Reveal.jsx';
import { useText } from '../texts/index.js';

// Captura completa de una web dentro de un navegador, con scroll propio
export function BrowserShot({ domain, tall, src, alt, ...props }) {
  const t = useText();
  return (
    <Reveal className={tall ? 'pj-browser pj-tall' : 'pj-browser'} effect="wipe">
      <div className="pj-bar" aria-hidden="true"><span /><span /><span /><em className="label">{domain}</em></div>
      <div className="pj-view" tabIndex={0} role="group" aria-label={`${alt}, ${t.scrollable}`}>
        <img loading="lazy" src={src} alt={alt} {...props} />
      </div>
    </Reveal>
  );
}

// La misma idea, en formato móvil
export function PhoneShot({ src, alt, ...props }) {
  const t = useText();
  return (
    <Reveal className="pj-phone" effect="wipe" tabIndex={0} role="group" aria-label={`${alt}, ${t.scrollable}`}>
      <img loading="lazy" src={src} alt={alt} {...props} />
    </Reveal>
  );
}
