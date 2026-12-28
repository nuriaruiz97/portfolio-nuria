import { useLayoutEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Cursor from './components/Cursor.jsx';
import { useMotion } from './hooks/useMotion.js';
import { useRoute } from './hooks/useRoute.js';
import { TextContext, texts } from './texts/index.js';
import Inicio from './pages/Inicio.jsx';
import Proyectos from './pages/Proyectos.jsx';
import Curriculum from './pages/Curriculum.jsx';

const PAGES = { inicio: Inicio, proyectos: Proyectos, curriculum: Curriculum };

// `initial`: idioma y página con los que se abre
export default function App({ initial }) {
  const { lang, page, target, visit } = useRoute(initial);
  const motion = useMotion();
  const Page = PAGES[page];

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('anim', motion);
  }, [motion]);

  return (
    <TextContext value={lang}>
      <a className="skip" href="#contenido">{texts[lang].skip}</a>
      <Header page={page} current={target === 'contacto' ? target : page} />
      <main id="contenido" tabIndex={-1}><Page /></main>
      {motion && <Curtain key={visit} go={visit > 0} />}
      <Cursor />
    </TextContext>
  );
}

// Cortina que pasa al cambiar de página
function Curtain({ go }) {
  const [running, setRunning] = useState(go);
  return <div className={running ? 'curtain go' : 'curtain'} aria-hidden="true" onAnimationEnd={() => setRunning(false)} />;
}
