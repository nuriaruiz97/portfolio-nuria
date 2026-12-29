import { useEffect, useRef, useState } from 'react';
import { useScrollFrame } from '../hooks/useScrollFrame.js';
import { LINKEDIN } from '../data/contact.js';
import { LANGS, PATHS } from '../routes.js';
import { useText } from '../texts/index.js';

// `current`: el enlace del menú que se marca; `page`: la página abierta
export default function Header({ page, current }) {
  const t = useText();
  const links = { ...t.paths, contacto: `${t.paths.inicio}#contacto` };
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header label">
      <div className="bar-top">
        <a className="logo d" href={t.paths.inicio}><img src="/favicon.svg" width="36" height="36" alt="" />Núria Ruiz<span>_</span></a>
        <nav className={open ? 'nav open' : 'nav'} id="menu" aria-label={t.nav.label}>
          {Object.entries(links).map(([id, href]) => (
            <a key={id} href={href} aria-current={id === current ? 'page' : undefined} onClick={close}>{t.nav[id]}</a>
          ))}
          <a className="li" href={LINKEDIN} target="_blank" rel="noopener" onClick={close}>
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <Languages page={page} />
        <button
          className="menu-btn"
          type="button"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? t.nav.close : t.nav.open}
          onClick={() => setOpen(!open)}
        >
          <svg className="bars" width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" /></svg>
          <svg className="x" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 1l16 16M17 1 1 17" /></svg>
        </button>
      </div>
      <Progress />
    </header>
  );
}

// Cada idioma lleva a la misma página en ese idioma
function Languages({ page }) {
  const t = useText();
  return (
    <nav className="langs" aria-label={t.language}>
      {Object.entries(LANGS).map(([code, { name }]) => (
        <a key={code} href={PATHS[code][page]} lang={code} hrefLang={code} aria-label={`${code.toUpperCase()}, ${name}`} aria-current={code === t.lang ? 'true' : undefined}>{code}</a>
      ))}
    </nav>
  );
}

// Barra de progreso de lectura
function Progress() {
  const ref = useRef(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  });
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
