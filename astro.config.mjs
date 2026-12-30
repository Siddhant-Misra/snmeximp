import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Pages address. For the company domain, set site to it and base to '/'.
  site: 'https://siddhant-misra.github.io',
  base: '/snmeximp/',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
