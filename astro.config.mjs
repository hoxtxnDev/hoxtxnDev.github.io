import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hoxtxndev.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
