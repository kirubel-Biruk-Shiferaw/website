// @ts-check
import { defineConfig } from 'astro/config';

// The repo is named "website", so the site is served from /website/.
// With a custom domain (or a <username>.github.io repo), remove `base`.
export default defineConfig({
  site: 'https://kirubel-biruk-shiferaw.github.io',
  base: '/website',
  trailingSlash: 'always',
});
