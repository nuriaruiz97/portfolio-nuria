import { useLayoutEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Cursor from './components/Cursor.jsx';
import { useMotion } from './hooks/useMotion.js';
import { useRoute } from './hooks/useRoute.js';
import Inicio from './pages/Inicio.jsx';
import Proyectos from './pages/Proyectos.jsx';
import Curriculum from './pages/Curriculum.jsx';
import Page from './components/Page.jsx';
import { LangContext, translate } from './i18n/index.jsx';

export default function App({ lang }) {
  const { page, target, visit } = useRoute();
  const motion = useMotion();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('anim', motion);
  }, [motion]);

  return (
    <LangContext value={lang}>
      <a className="skip" href="#contenido">{translate(lang, 'Saltar al contenido')}</a>
      <Header current={target === 'contacto' ? target : page} hash={target ?? page} />
      <main id="contenido" tabIndex={-1}>
        <Page name="inicio" current={page}><Inicio /></Page>
        <Page name="proyectos" current={page}><Proyectos /></Page>
        <Page name="curriculum" current={page}><Curriculum /></Page>
      </main>
      {motion && <Curtain key={visit} go={visit > 0} />}
      <Cursor />
    </LangContext>
  );
}

// Cortina que pasa al cambiar de página
function Curtain({ go }) {
  const [running, setRunning] = useState(go);
  return <div className={running ? 'curtain go' : 'curtain'} aria-hidden="true" onAnimationEnd={() => setRunning(false)} />;
}
