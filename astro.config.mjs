// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import pathPrefix from './src/integrations/path-prefix.ts';

export default defineConfig({
  site: 'https://www.flock.community',
  outDir: '_site',
  // GitHub Pages serves /foo from foo.html
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [react(), pathPrefix(process.env.PATH_PREFIX || '/')],
  devToolbar: { enabled: false },
});
