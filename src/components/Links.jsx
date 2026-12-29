import { CV, EMAIL } from '../data/contact.js';
import { useText } from '../texts/index.js';

export const external = { target: '_blank', rel: 'noopener' };

// Botón morado con flecha, para salir a otra web
export function VisitLink({ href, children }) {
  return (
    <a className="pj-link" href={href} {...external}>
      {children}
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    </a>
  );
}

export function MailButton({ look = 'white', children = EMAIL }) {
  return <a className={`btn btn-${look}`} href={`mailto:${EMAIL}`}>{children}</a>;
}

export function CvButton({ look = 'ghost' }) {
  const t = useText();
  return <a className={`btn btn-${look}`} href={CV[t.lang]} download>{t.downloadCv}</a>;
}
