import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { langFromPath } from './i18n/index.jsx';
import './styles.css';

const root = document.getElementById('root');
const lang = langFromPath(window.location.pathname);
document.documentElement.lang = lang;

// Publicada, la página ya trae el HTML escrito (scripts/prerender.js); en desarrollo llega vacía
if (root.firstElementChild) hydrateRoot(root, <App lang={lang} />);
else createRoot(root).render(<App lang={lang} />);
