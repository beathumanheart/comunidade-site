import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// BASE_PATH is set by the GitHub Pages workflow to "/<repo-name>/".
// For a custom domain later, set it to "/".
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
