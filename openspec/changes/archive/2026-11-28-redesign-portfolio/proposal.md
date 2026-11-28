# Proposal

## Why

The current portfolio is technically sound but its terminal-themed presentation buries the strongest proof — the Tennis Umpire Android app — below About, Stack and Experience, and reads more like a terminal tinkering page than the portfolio of a junior native Android developer. At the same time, the English and Spanish pages have drifted (UPV is missing in English), the site has no language preference control, and accessibility, SEO and image performance debt make it weaker than the work it presents.

This change turns the portfolio into a work-first, Android-native editorial experience built around a Doppler signal identity, while keeping the existing information and both languages.

## What Changes

- Replace the terminal-themed visual system with the **Doppler** direction: near-black green-tinted surfaces, warm bone text, signal lime and project-specific accents, Roboto Flex + JetBrains Mono, 12-column editorial grid and a scroll-linked Doppler waveform.
- Reorder the page to lead with proof: hero (name, role, availability, GM.OS card) → selected work → stack → experience → about/education → contact.
- Showcase exactly four projects: **Tennis Umpire** (featured), **Karate Sharp**, **TermTetris** and **Death Road Protocol**, each with a coherent media frame (phone, game, terminal), type label, stack and existing links. Do not add LiberGuardia or Guimor Music.
- Remove the generic terminal animation from the hero; keep the terminal only as a visual frame for TermTetris and Death Road.
- Add UPV to the English experience so both languages carry the same three internships; keep the UPV description generic and do not name LiberGuardia.
- Mark availability as immediate for junior roles and internships; clarify Ahora Software as a one-month intensive internship.
- Add a persistent EN/ES toggle with route-based navigation, preference storage, correct `<html lang>`, canonical and `hreflang`; auto-detection only applies when no preference is stored.
- Consolidate duplicated page data into one typed bilingual content source so the two locales cannot drift again.
- Add SEO and discovery: page titles, descriptions, Open Graph/Twitter metadata, JSON-LD Person, sitemap, robots, canonical URLs for `guillermo-mora.github.io`, and a proper SVG favicon.
- Add a downloadable CV action using the existing English and Spanish PDFs.
- Keep Google Analytics and add events for CV downloads, email copies and outbound project/contact links.
- Fix the audit issues the redesign touches: missing `h1`/`main`, broken heading hierarchy, `lang="en"` on the Spanish page, stray comma in contact links, missing `rel`, portrait alt typo, missing focus styles, unoptimized project images, infinite terminal animation and missing reduced-motion support.
- Improve performance: Astro image optimization for every project asset, responsive AVIF/WebP, font subsetting, a bounded GSAP/ScrollTrigger motion layer and a 2D canvas waveform instead of Three.js.

## Capabilities

### New Capabilities

- `portfolio-experience`: the public portfolio's content architecture, visual system, project showcase, responsive navigation, motion, accessibility, performance and analytics events.
- `bilingual-content`: English/Spanish content parity, route-based language switching, preference persistence, automatic detection on first visit and language metadata.
- `portfolio-discovery`: search and social discovery metadata, structured data, sitemap, canonical URLs and favicon.

### Modified Capabilities

None.

## Impact

- Pages: `src/pages/index.astro`, `src/pages/es/index.astro`.
- Layout and styles: `src/layouts/Layout.astro`, `src/styles/global.css` and new token/motion styles.
- Components: existing `src/components/*` will be replaced or reorganized into layout, section and UI components; `Terminal.astro` and `CurrentState.astro` are removed or superseded.
- New content/i18n layer: a typed bilingual content module and locale helpers.
- Assets: existing project images and portrait are reused; new frames and treatments are applied in code. A higher-resolution portrait can replace the current file without layout changes.
- Configuration and dependencies: `astro.config.mjs` gains `site` for `guillermo-mora.github.io`; static build remains. Likely additions: GSAP/ScrollTrigger, a variable font package, Astro image tooling already present, and sitemap support.
- SEO/analytics: metadata, JSON-LD, sitemap/robots, favicon and GA event calls.
- No backend, API, database or deployment-platform change.
