import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://siddhanttiwary.xyz',
  output: 'static',
  trailingSlash: 'always',
  server: { host: '127.0.0.1', port: 4176 },
  vite: { server: { strictPort: true } },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
});
