# Cheema Dental — multi-location site

One Astro layout renders every office from a single JSON file in `src/offices/`.
Drop in `src/offices/<slug>.json` and a new location ships — no markup edits.

The design is the **Laurelwood "white + royal-blue"** system from Claude Design,
recreated pixel-faithfully as Astro components. The flagship office is **Valley
View Dental** (Cheema Dental Group) in Tracy, CA.

```
src/
  offices/tracy.json          ← per-office values (the ONE file you edit per location)
  data/services.ts            ← GROUP-level service catalog (~26 services × 8 categories)
  data/pages.ts               ← GROUP-level standalone pages (financing, new-patients, …)
  lib/{offices.ts, photos.ts} ← office loader + photo→ImageMetadata resolver
  layouts/OfficeLayout.astro  ← homepage shell (<head>, theme, section order)
  layouts/InnerLayout.astro   ← inner-page shell (header/footer + hero band + breadcrumb)
  components/*.astro          ← homepage sections + shared primitives
  styles/                     ← brand.css + colors_and_type.css + site.css
  pages/
    index.astro               ← root renders the flagship (Tracy) home
    [office].astro            ← /<office>/                       home
    [office]/services/index   ← /<office>/services/              services hub (grouped)
    [office]/services/[service] ← /<office>/services/<slug>/     26 service detail pages
    [office]/doctors/[doctor] ← /<office>/doctors/<slug>/        per-doctor pages
    [office]/[page]           ← /<office>/<slug>/                financing, new-patients,
                                  technology, tour, careers, smile-gallery, privacy, terms
  assets/office-hero.jpg      ← og image, optimized at build
  assets/photos/*.jpg         ← stock photos (hero, doctors, stories, gallery, invisalign)
functions/api/lead.js         ← stubbed lead-capture endpoint (Cloudflare Pages Function)
public/_headers, wrangler.toml ← Cloudflare Pages deploy config
```

## Site architecture

The information architecture mirrors a real multi-location dental group (it was
checked against the reference practice's published `sitemap.xml`). **40 static
pages** build for one office; everything scales per-office automatically:

- **Per-office values** (name, phone, address, hours, doctors, promo, book URL)
  live in `src/offices/<slug>.json` — the single source of truth.
- **Group-level clinical content** (service copy, standalone-page copy) lives in
  `src/data/*.ts` — written once, shared by all 20 offices, with office values
  (city, phone, book link) interpolated at render. You don't rewrite service
  pages per location.
- Add an office → drop in `src/offices/<slug>.json`; its **entire subtree**
  (`/<slug>/`, services hub + 26 detail pages, 4 doctor pages, 8 content pages)
  regenerates with **no other edits**.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 (`/` and `/tracy/`) |
| `npm run build` | Static build to `./dist` (runs build-time image optimization) |
| `npm run preview` | Preview the built static site |
| `npm run pages:dev` | `wrangler pages dev ./dist` — serves the site **with** the `/api/lead` Function |

> **Lead form in `astro dev`:** plain `astro dev` does not run Pages Functions, so
> `POST /api/lead` 404s and you'll see one console 404. The form is built to fall
> back gracefully and still show its success state. To exercise the real endpoint,
> run `npm run build && npm run pages:dev`.

---

## `src/offices/*.json` — every field

Field names exactly as the layout reads them.

### Identity / group
| Field | Type | Notes |
|---|---|---|
| `slug` | string | URL segment → `/{slug}/`. Falls back to the filename. |
| `group` | string | Group brand, e.g. `Cheema Dental`. Logo wordmark + tile initial. |
| `groupFull` | string | Full legal group name. Footer copyright. |
| `tagline` | string | Short brand tagline. Footer + meta. |

### This office
| Field | Type | Notes |
|---|---|---|
| `name` | string | Office name, e.g. `Valley View Dental`. Title, logo sub-line. |
| `city` | string | City. Eyebrows, footer "★ this location", credential card. |
| `state` | string | State abbr, e.g. `CA`. `<title>`. |
| `region` | string | Full region/state name (prose). |
| `neighborhood` | string | Neighborhood (map label). |
| `phone` | string | Display phone, e.g. `(209) 320-1641`. |
| `phoneHref` | string | `tel:` link target. |
| `email` | string | Contact email → `mailto:`. |
| `bookUrl` | string | **Every "Book a Visit" CTA + promo CTA point here.** |

### Address / map
| Field | Type | Notes |
|---|---|---|
| `address.line1` | string | Street line. |
| `address.line2` | string | Suite/unit (optional; `""` omits it). |
| `address.cityStateZip` | string | City, state ZIP line. |
| `address.full` | string | Single-line address (convenience / schema). |
| `mapLabel` | string | Caption on the map placeholder. |
| `directionsHref` | string | "Get directions" link (Google Maps). |

### Hours & trust numbers
| Field | Type | Notes |
|---|---|---|
| `hours[]` | array | `{ day, time }`. `time: "Closed"` renders muted. |
| `rating` | string | Star rating, e.g. `4.9`. Hero chip + reviews card. |
| `reviewCount` | string | Review count, e.g. `480`. Hero chip + reviews headline. |
| `established` | string | Year founded (prose/data). |
| `badge.value` | string | Big number on the hero floating credential card. |
| `badge.label` | string | Caption under it. |

### Promo bar
| Field | Type | Notes |
|---|---|---|
| `promo.tag` | string | Mono eyebrow on the slim top bar (e.g. `New patients`). |
| `promo.text` | string | Offer text. |
| `promo.cta` | string | Link label → `bookUrl`. Omit `promo` entirely to hide the bar. |

### Hero
| Field | Type | Notes |
|---|---|---|
| `hero.eyebrow` | string | Location eyebrow (with map-pin). |
| `hero.headline` | string (HTML) | `<em>` → blue highlight word. |
| `hero.sub` | string | Sub-headline + meta description. |
| `hero.primaryCta` | string | Primary button label (also in header). |
| `hero.figureCap` | string | Caption on the hero figure. |
| `hero.photo` | string | Photo filename in `src/assets/photos/` for the hero figure. |
| `hero.trust[]` | array | `{ icon, text }` — the three trust chips (Lucide icon name). |

### Invisalign provider band
| Field | Type | Notes |
|---|---|---|
| `invisalign.tier` | string | Provider tier, e.g. `Sapphire`. Badge sub-line. |
| `invisalign.year` | string | Tier year. Badge sub-line. |
| `invisalign.eyebrow` | string | Section eyebrow. |
| `invisalign.headline` | string (HTML) | `<em>` highlight (e.g. `Invisalign`). |
| `invisalign.blurb` | string | Supporting paragraph. |
| `invisalign.cta` | string | Button label → `bookUrl`. |
| `invisalign.photo` | string | Photo filename for the band figure. Omit the whole `invisalign` object to hide the band. |

### Video paths
| Field | Type | Notes |
|---|---|---|
| `video.leadership` | string | Path to the leadership video (placeholder until a real file lands in `public/videos/`). |
| `video.leadershipPoster` | string | Poster image path. |
| `about.videoSrc` | string | Same leadership video, carried on the About figure. |
| `testimonials[].videoSrc` | string | Per-testimonial video path. |

### Why-choose-us pillars
| Field | Type | Notes |
|---|---|---|
| `pillars[]` | array | `{ icon, title, desc }` (Lucide icon name). Four shown. |

### Services
| Field | Type | Notes |
|---|---|---|
| `servicesIntro` | string | Section lead. |
| `services[]` | array | `{ icon, name, desc }`. Six-up grid; cards link to `bookUrl`. |

### About
| Field | Type | Notes |
|---|---|---|
| `about.eyebrow` | string | Section eyebrow. |
| `about.headline` | string (HTML) | `<em>` highlight. |
| `about.body[]` | string[] | Paragraphs. |
| `about.videoCap` | string | Leadership video caption. |
| `about.videoLength` | string | Duration badge. |
| `about.videoSrc` | string | (see Video paths) |
| `about.stat1` / `about.stat2` | object | `{ value, label }` — the two stats. |

### Doctors
| Field | Type | Notes |
|---|---|---|
| `doctorsIntro` | string | Section lead. |
| `doctors[]` | array | `{ name, title, credentials, bio, photo }` — `photo` = filename in `src/assets/photos/`. |

### Implant pricing guide (lead form)
| Field | Type | Notes |
|---|---|---|
| `guide.eyebrow` | string | Eyebrow. |
| `guide.headline` | string (HTML) | `<em>` highlight. |
| `guide.body` | string | Intro paragraph. |
| `guide.bullets[]` | string[] | Checklist bullets. |
| `guide.cta` | string | Submit button label. |
| `guide.figureCap` | string | (reserved) |

### Video testimonials
| Field | Type | Notes |
|---|---|---|
| `testimonialsIntro` | string | Section lead. |
| `testimonials[]` | array | `{ name, detail, quote, length, videoSrc, photo }` — `photo` = video-poster filename. |

### Written reviews
| Field | Type | Notes |
|---|---|---|
| `reviews[]` | array | `{ name, source, stars, text, date }`. |

### Footer
| Field | Type | Notes |
|---|---|---|
| `locations[]` | string[] | Group locations grid; the current `city` gets a ★. |

---

## Image optimization

`astro.config.mjs` enables Astro's built-in **Sharp** service. At build time,
images imported from `src/assets/` and rendered with `<Image>`/`<Picture>` (or
`getImage()`) are resized and re-encoded to WebP/AVIF and content-hashed into
`dist/_astro/`. The `og:image` and **every photo in `src/assets/photos/`** run
through it (hero, doctors, testimonials, About video poster, Invisalign band —
28 responsive variants generated on build).

Photos are referenced from the office JSON by **filename** (e.g. `"photo":
"hero.jpg"`); `src/lib/photos.ts` resolves the name to its optimized
`ImageMetadata`, and `Figure`/`VideoFigure` render an `<Image>` cover (falling
back to the duotone placeholder when no `photo` is set). To swap real photography
in: replace the file in `src/assets/photos/` keeping the same name — done.

> The current photos are **Unsplash/Flickr stock placeholders** (interiors,
> portraits, patients). Replace with the practice's own photography before launch.

## Cloudflare Pages deploy

Static output + Functions, zero extra adapter:

- **Build command:** `npm run build` · **Output dir:** `dist`
- `wrangler.toml` sets `pages_build_output_dir = "./dist"`.
- `functions/api/lead.js` deploys automatically as `POST /api/lead`.
- `public/_headers` long-caches hashed assets and sets baseline security headers.

Deploy: connect the repo in the Cloudflare Pages dashboard (build `npm run build`,
output `dist`), or `npx wrangler pages deploy ./dist`.

## Adding an office

1. `cp src/offices/tracy.json src/offices/modesto.json`
2. Edit the values (set `slug: "modesto"`).
3. `npm run build` → `/modesto/` is generated. Done.
