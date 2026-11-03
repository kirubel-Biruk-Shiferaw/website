// @ts-check
import { defineConfig } from 'astro/config';

// For a repo named <username>.github.io the site lives at the root.
// If you use a different repo name, set `base: '/<repo-name>'` as well.
export default defineConfig({
  site: 'https://kirubel-biruk-shiferaw.github.io',
  trailingSlash: 'always',
});
