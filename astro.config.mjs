import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tom61-bl.github.io',
  base: '/sonora-zine',
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
