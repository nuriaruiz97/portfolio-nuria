import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const render = (route) => renderToString(<App initial={route} />);
export { writeHead } from './head.js';
export { texts } from './texts/index.js';
export { LANGS, ORIGIN, PATHS, ROUTES } from './routes.js';
