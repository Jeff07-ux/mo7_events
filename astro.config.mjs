// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Replace with the production domain before deploying.
export default defineConfig({
  site: 'https://mo7events.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/variants/') })],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { plugins: [tailwindcss()] },
});
