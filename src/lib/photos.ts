import type { ImageMetadata } from 'astro';

// Eagerly map every photo in src/assets/photos to its optimized ImageMetadata,
// keyed by bare filename (e.g. "hero.jpg"). Office JSON references photos by
// that filename; components resolve them with photo().
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const byName: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(modules)) {
  const file = path.split('/').pop()!;
  byName[file] = mod.default;
}

/** Look up an optimized image by filename. Returns undefined if missing. */
export function photo(name?: string): ImageMetadata | undefined {
  return name ? byName[name] : undefined;
}
