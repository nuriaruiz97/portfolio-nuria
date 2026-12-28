import { useEffect, useRef, useState } from 'react';
import { useScrollFrame } from '../hooks/useScrollFrame.js';
import LangSwitch from './LangSwitch.jsx';
import { LINKEDIN } from '../data/contact.js';
import { useT } from '../i18n/index.jsx';

const LINKS = [
  ['inicio', 'Inicio'],
  ['proyectos', 'Proyectos'],
  ['curriculum', 'Currículum'],
  ['contacto', 'Contacto'],
];

export default function Header({ current, hash }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header mono">
      <div className="bar-top">
        <a className="logo d" href="#inicio">Núria Ruiz<span>_</span></a>
        <nav className={open ? 'nav open' : 'nav'} id="menu" aria-label={t('Principal')}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === current ? 'page' : undefined} onClick={close}>{t(label)}</a>
          ))}
          <a className="li" href={LINKEDIN} target="_blank" rel="noopener" onClick={close}>
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <LangSwitch hash={hash} />
        <button
          className="menu-btn"
          type="button"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={t(open ? 'Cerrar menú' : 'Abrir menú')}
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

// Barra de progreso de lectura
function Progress() {
  const ref = useRef(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  });
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
