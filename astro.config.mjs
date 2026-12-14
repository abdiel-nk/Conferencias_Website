// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://abdiel-nk.github.io/Conferencias_Website',
  trailingSlash: 'ignore',
  build: {
    format: 'file',
  },
  compressHTML: true,
});
