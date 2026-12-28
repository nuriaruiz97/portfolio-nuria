import Reveal from './Reveal.jsx';
import { CV, EMAIL } from '../data/contact.js';
import { useFile, useLang, useT } from '../i18n/index.jsx';

export const external = { target: '_blank', rel: 'noopener' };

// Botón morado con flecha, para salir a otra web
export function VisitLink({ href, children }) {
  return (
    <Reveal as="a" className="pj-link" href={href} {...external}>
      {children}
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    </Reveal>
  );
}

// `as={Reveal}` lo hace entrar animado
export function MailButton({ as: Tag = 'a', look = 'white', children = EMAIL }) {
  const props = Tag === Reveal ? { as: 'a' } : {};
  return <Tag {...props} className={`btn btn-${look}`} href={`mailto:${EMAIL}`}>{children}</Tag>;
}

export function CvButton({ as: Tag = 'a', look = 'ghost' }) {
  const t = useT();
  const file = useFile();
  const lang = useLang();
  const props = Tag === Reveal ? { as: 'a' } : {};
  return <Tag {...props} className={`btn btn-${look}`} href={file(CV[lang])} download>{t('Descargar CV (PDF)')}</Tag>;
}
