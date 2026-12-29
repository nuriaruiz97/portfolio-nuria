import Header from './components/Header.jsx';
import Cursor from './components/Cursor.jsx';
import { useRoute } from './hooks/useRoute.js';
import { TextContext, texts } from './texts/index.js';
import Inicio from './pages/Inicio.jsx';
import Proyectos from './pages/Proyectos.jsx';
import Curriculum from './pages/Curriculum.jsx';

const PAGES = { inicio: Inicio, proyectos: Proyectos, curriculum: Curriculum };

// `initial`: idioma y página con los que se abre
export default function App({ initial }) {
  const { lang, page, target } = useRoute(initial);
  const Page = PAGES[page];

  return (
    <TextContext value={lang}>
      {/* n90: el estilo de la portada, en inicio.css */}
      <div className={page === 'inicio' ? 'n90' : undefined}>
        <a className="skip" href="#contenido">{texts[lang].skip}</a>
        <Header page={page} current={target === 'contacto' ? target : page} />
        <main id="contenido" tabIndex={-1}><Page /></main>
      </div>
      <Cursor />
    </TextContext>
  );
}
