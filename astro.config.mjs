import { defineConfig } from 'astro/config';

// Static output → builds to ./dist, which Cloudflare Pages serves directly.
// Image optimization runs at BUILD TIME via the built-in Sharp service, so the
// optimized assets are baked into the static output (no runtime image worker
// needed on Cloudflare Pages). Drop real office photos into src/assets and use
// the <Image>/<Picture> components in the figures to get responsive AVIF/WebP.
export default defineConfig({
  site: 'https://cheemadental.com',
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
