// Shared loader so every route's getStaticPaths reads offices the same way.
export function allOffices(): any[] {
  const mods = import.meta.glob('../offices/*.json', { eager: true });
  return Object.entries(mods).map(([path, mod]: [string, any]) => {
    const office = mod.default ?? mod;
    office.slug = office.slug || path.split('/').pop()!.replace('.json', '');
    return office;
  });
}

/** Site base (e.g. "/" locally, "/dentalofficewebsite/" on GitHub Pages). */
export const BASE_URL = import.meta.env.BASE_URL || '/';

/** Join a path onto the deploy base, e.g. withBase('/favicon.svg'). */
export function withBase(path = ''): string {
  const b = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${b}${p}` || '/';
}

/** Base path for an office's subtree, e.g. "/tracy" or "/dentalofficewebsite/tracy". */
export const base = (office: any) => withBase(`/${office.slug}`);
