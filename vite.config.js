import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En desarrollo, Vite no abre solo el index.html de las carpetas de public/
const hiringDay = {
  name: 'hiring-day',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/hiring-day/') req.url = '/hiring-day/index.html';
      next();
    });
  },
};

export default defineConfig({
  base: './',
  plugins: [react(), hiringDay],
});
