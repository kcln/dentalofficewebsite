import { defineConfig } from 'astro/config';

// GitHub Pages serves a project repo from a subpath, so when GITHUB_PAGES=true
// (set by the deploy workflow) we build with site=kcln.github.io and a base of
// /dentalofficewebsite. Local dev and the Cloudflare deploy stay at root.
const PAGES = process.env.GITHUB_PAGES === 'true';

// Static output → builds to ./dist. Image optimization runs at BUILD TIME via
// the built-in Sharp service, so optimized assets are baked into the static
// output. Drop real office photos into src/assets and render them with
// <Image>/<Picture> to get responsive AVIF/WebP.
export default defineConfig({
  site: PAGES ? 'https://kcln.github.io' : 'https://cheemadental.com',
  base: PAGES ? '/dentalofficewebsite' : undefined,
  output: 'static',
  image: {
    // Default Sharp service: build-time resize + AVIF/WebP generation.
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  build: {
    // Cloudflare Pages serves /tracy/ etc. cleanly with directory format.
    format: 'directory',
  },
});
