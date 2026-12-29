import { useText } from '../texts/index.js';

// Captura completa de una web dentro de un navegador, con scroll propio
export function BrowserShot({ domain, tall, src, alt, ...props }) {
  const t = useText();
  return (
    <div className={tall ? 'pj-browser pj-tall' : 'pj-browser'}>
      <div className="pj-bar" aria-hidden="true"><span /><span /><span /><em className="label">{domain}</em></div>
      <div className="pj-view" tabIndex={0} role="group" aria-label={`${alt}, ${t.scrollable}`}>
        <img loading="lazy" src={src} alt={alt} {...props} />
      </div>
    </div>
  );
}

// La misma idea, en formato móvil
export function PhoneShot({ src, alt, ...props }) {
  const t = useText();
  return (
    <div className="pj-phone" tabIndex={0} role="group" aria-label={`${alt}, ${t.scrollable}`}>
      <img loading="lazy" src={src} alt={alt} {...props} />
    </div>
  );
}
