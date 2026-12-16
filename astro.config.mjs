import {defineConfig} from 'astro/config';

// Domínio próprio (GitHub Pages com domínio personalizado; o endereço github.io redireciona para cá).
export default defineConfig({
  site: 'https://docelo.app.br',
  base: '/',
  trailingSlash: 'ignore',
});
