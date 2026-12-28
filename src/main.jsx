import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { findRoute } from './routes.js';
import './styles.css';

const root = document.getElementById('root');
const app = <App initial={findRoute(window.location.pathname) ?? findRoute('/')} />;

// Publicada, la página ya trae el HTML escrito (scripts/prerender.js); en desarrollo llega vacía
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
