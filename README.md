# Digital Doppler — Guillermo Mora Mortes

Work-first portfolio for Guillermo Mora Mortes, an Android developer in Valencia.
Built with Astro as a static site, with English at `/` and Spanish at `/es/`.

## Commands

```bash
npm install
npm run dev        # local dev server
npm run check      # Astro + TypeScript diagnostics
npm run build      # static build in dist/
npm run preview    # preview the production build
```

The build uses `site: "https://guillermo-mora.github.io"` and the
`@astrojs/sitemap` integration. `dist/sitemap-index.xml` and `dist/sitemap-0.xml`
contain both locale URLs.

## Content model

All page copy lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `Locale` is `"en" | "es"`.
- `PortfolioContent` is the shared interface for both locales.
- `en` and `es` are the two content objects.

Metadata, navigation, hero, work, stack, experience, about, education, contact,
CV paths and accessibility labels all come from this module. Components receive
the active content object and do not hard-code locale strings, so a missing field
in either locale fails `npm run check`.

Add or edit copy in both objects. Project records are keyed by `slug`; the image
map in [`src/components/sections/Work.astro`](src/components/sections/Work.astro)
maps each slug to its asset, so reordering projects cannot attach the wrong
screenshot.

## Locale model

- English is served at `/`; Spanish at `/es/`.
- `LanguageToggle` switches routes and stores the explicit choice in
  `localStorage["gm-locale"]`.
- The inline script in `src/layouts/Layout.astro` applies the stored choice
  before the page renders. With no stored choice, it auto-detects only at the
  English root `/`: Spanish-preferring browsers are sent to `/es/`, everyone
  else stays on `/`. A direct `/es/` URL is never redirected away, so shared
  links and `hreflang` targets keep working.
- A stored choice always wins, so an explicit selection is never overridden.
- The current hash is carried across a language switch.
- Each route sets its own `<html lang>` and emits canonical, `hreflang` and
  `og:locale` metadata.

## Replacing images

Project images live in `src/images/` and the portrait is
`src/images/guillermo-mora-mortes.jpg`.

1. Replace the file in place, keeping the same filename, or update the import in
   `Work.astro` / `About.astro`.
2. Keep the project screenshots at 16:9 where possible. The media frames handle
   cropping, but 16:9 avoids awkward crops.
3. The portrait slot is a 4:5 frame with `object-fit: cover` and a configurable
   `object-position` in [`src/components/ui/Portrait.astro`](src/components/ui/Portrait.astro).
   A larger or full-body replacement keeps the layout coherent; adjust
   `object-position` if the face needs more room.
4. All project media and the portrait use Astro `<Picture>` with AVIF/WebP
   sources, explicit aspect-ratio wrappers, `sizes` per layout and lazy loading
   below the fold. The featured Tennis Umpire image is eager with high fetch
   priority.

## Deployment

The site is configured for GitHub Pages at the domain root:
`https://guillermo-mora.github.io/`.

```bash
npm run build
```

Deploy the contents of `dist/` to the `gh-pages` branch or the Pages root.
If the site is ever served from a subpath, set `base` in `astro.config.mjs` and
update the canonical/OG URLs in `src/layouts/Layout.astro` before release.

## Analytics

Google Analytics 4 (`G-HBXR94MSPB`) stays in the document head with the existing
site verification meta. [`src/scripts/analytics.ts`](src/scripts/analytics.ts)
sends best-effort events:

| Event | Parameters |
|---|---|
| `cv_download` | `locale`, `file` |
| `email_copy` | `locale` |
| `outbound_click` | `link_category`, `project` |
| `language_switch` | `from`, `to` |

No email address, name or free-text content is sent. Analytics never blocks
navigation.

## Deferred items

- **Smooth scrolling:** native scroll was kept after the performance and
  accessibility pass. Lenis was not added; if it is introduced later it must be
  the only smooth-scroll engine, synced with ScrollTrigger, and bypassed under
  reduced motion.
- **Portrait:** the current 128×128 file is treated with a duotone/halftone
  frame. A higher-resolution or full-body portrait can replace it without a
  layout change.
- **OG art:** the 1200×630 image is language-neutral; its art direction can be
  refined without changing the metadata contract.

## Structure

```text
src/
  data/portfolio.ts          typed bilingual content
  i18n/index.ts              locale detection and path helpers
  layouts/Layout.astro       html lang, metadata, shell, scripts
  components/
    layout/                  Header, MobileDock, Footer, SkipLink
    sections/                Hero, Work, Stack, Experience, About, Contact
    ui/                      Button, Tag, SectionLabel, ProjectCard,
                             MediaFrame, SignalWave, SystemCard,
                             LanguageToggle, Portrait
  pages/index.astro          English route
  pages/es/index.astro       Spanish route
  styles/tokens.css          Doppler design tokens
  styles/global.css          reset, fonts, base typography
  scripts/                   analytics, clock, language, motion, nav, signal
public/
  cv/                        localized CV PDFs
  fonts/                     self-hosted Latin WOFF2 files
  favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.png
  robots.txt
```
