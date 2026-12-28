import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');

// Publicada, la página ya trae el HTML escrito (scripts/prerender.js); en desarrollo llega vacía
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
