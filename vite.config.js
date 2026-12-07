import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// The site is served at the root of bosque-das-avelas.org, so the base is "/".
// BASE_PATH can override it (e.g. "/<repo-name>/" for a github.io preview).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        agenda: resolve(__dirname, 'agenda.html'),
        evento: resolve(__dirname, 'evento.html'),
        // GitHub Pages serves 404.html for any unknown path: it renders /diario/<slug> and /agenda/<slug>.
        notfound: resolve(__dirname, '404.html'),
        privacidade: resolve(__dirname, 'privacidade.html'),
        conhecer: resolve(__dirname, 'conhecer.html'),
        diaadia: resolve(__dirname, 'dia-a-dia.html'),
        envolvete: resolve(__dirname, 'envolve-te.html'),
        entrar: resolve(__dirname, 'entrar.html'),
        membros: resolve(__dirname, 'membros/index.html'),
      },
    },
  },
});
