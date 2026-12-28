import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeHead } from './src/head.js';
import { findRoute } from './src/routes.js';

// Lo que hace falta solo en desarrollo; publicada, lo resuelve scripts/prerender.js
const devPages = {
  name: 'dev-pages',
  apply: 'serve',
  configureServer(server) {
    // Vite no abre solo el index.html de las carpetas de public/
    server.middlewares.use((req, res, next) => {
      if (req.url === '/hiring-day/') req.url = '/hiring-day/index.html';
      next();
    });
  },
  transformIndexHtml: (html, { originalUrl = '/' }) =>
    writeHead(html, findRoute(originalUrl.split(/[?#]/)[0]) ?? findRoute('/')),
};

export default defineConfig({
  plugins: [react(), devPages],
});
