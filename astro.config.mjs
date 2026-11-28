import {defineConfig} from 'astro/config';

// Endereço provisório no GitHub Pages: https://waarreno.github.io/docelo-site/
export default defineConfig({
  site: 'https://waarreno.github.io',
  base: '/docelo-site',
  trailingSlash: 'ignore',
});
