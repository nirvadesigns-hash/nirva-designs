// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Local development runs on Node so the Keystatic editor can save content to
// disk. Production builds target Cloudflare Workers.
const isDev = process.argv.includes('dev');

export default defineConfig({
  // TODO: replace with the final domain before launch.
  site: 'https://www.nirvadesigns.com.au',
  trailingSlash: 'never',
  // Emit /page.html (not /page/index.html) so Cloudflare serves /page without
  // redirecting to /page/ — keeps URLs identical to the canonical tags.
  build: { format: 'file' },
  adapter: isDev ? undefined : cloudflare({ imageService: 'compile' }),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({
      filter: (page) => !/\/(thank-you|keystatic)/.test(page),
    }),
  ],
});
