// Shared loader so every route's getStaticPaths reads offices the same way.
export function allOffices(): any[] {
  const mods = import.meta.glob('../offices/*.json', { eager: true });
  return Object.entries(mods).map(([path, mod]: [string, any]) => {
    const office = mod.default ?? mod;
    office.slug = office.slug || path.split('/').pop()!.replace('.json', '');
    return office;
  });
}

/** Base path for an office's subtree, e.g. "/tracy". */
export const base = (office: any) => `/${office.slug}`;
