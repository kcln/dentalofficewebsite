import type { APIContext } from 'astro';
import { withBase } from '../lib/offices.ts';

// Generated so the Sitemap line tracks the configured site + base.
// (Note: on a GitHub Pages *project* site this file lives under the base
// path, where crawlers won't look for it — it's effective on the root
// Cloudflare Pages deployment.)
export async function GET({ site }: APIContext) {
  const root = (site ?? new URL('https://kcln.github.io')).href.replace(/\/$/, '');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${root}${withBase('/sitemap.xml')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
