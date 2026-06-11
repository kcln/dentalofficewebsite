import type { APIContext } from 'astro';
import { allOffices, withBase } from '../lib/offices.ts';
import { SERVICES } from '../data/services.ts';
import { PAGES } from '../data/pages.ts';

// Hand-rolled sitemap (no extra dependency): enumerates every static route
// the dynamic pages generate, against the configured `site` + base.
export async function GET({ site }: APIContext) {
  const root = (site ?? new URL('https://kcln.github.io')).href.replace(/\/$/, '');

  const paths: string[] = [withBase('/')];
  for (const office of allOffices()) {
    const b = `/${office.slug}`;
    paths.push(withBase(`${b}/`));
    paths.push(withBase(`${b}/services/`));
    for (const s of SERVICES) paths.push(withBase(`${b}/services/${s.slug}/`));
    for (const d of office.doctors || []) paths.push(withBase(`${b}/doctors/${d.slug}/`));
    for (const p of PAGES) paths.push(withBase(`${b}/${p.slug}/`));
  }

  const urls = [...new Set(paths)]
    .map((p) => `  <url><loc>${root}${p}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
