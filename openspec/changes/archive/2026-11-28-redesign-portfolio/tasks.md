# Tasks

## 1. Foundation and content model

- [x] 1.1 Add `gsap`, `@astrojs/sitemap`, `astro-icon`, `@iconify-json/simple-icons` and `@iconify-json/solar`; add `@astrojs/check` and `typescript` as dev dependencies with a `check` script; verify `npm install`, `npm run check` and `npm run build` succeed.
- [x] 1.2 Set `site: "https://guillermo-mora.github.io"` in `astro.config.mjs` and register the sitemap integration; verify the build emits a sitemap containing `/` and `/es/`.
- [x] 1.3 Create `src/styles/tokens.css` with the color, type, spacing, radius and motion tokens from `design.md`, and update `global.css` with the reset, base typography and reduced-motion defaults; verify the page renders with the new background, text and accent colors.
- [x] 1.4 Self-host Roboto Flex and JetBrains Mono as Latin-subset WOFF2 files, add `@font-face` declarations with `font-display: swap`, preload the display face and add metric-matched fallbacks; verify the browser loads only local WOFF2 files and no external font request.
- [x] 1.5 Create `src/data/portfolio.ts` with `Locale`, `PortfolioContent`, `en` and `es`, covering metadata, navigation, hero, work, stack, experience, about, education, contact, CV and availability; verify `npm run check` fails when a locale omits a required field.
- [x] 1.6 Create `src/i18n/index.ts` with locale detection, localized path helpers, alternate-path helpers and CV path helpers; verify both routes resolve to the expected content and paths.
- [x] 1.7 Add a `README.md` documenting the commands, the content module, the locale model and how to replace the portrait and project images; verify every command in the README runs as written.

## 2. Bilingual routing and preference

- [x] 2.1 Rebuild `src/layouts/Layout.astro` as the shared shell with `locale`, `<html lang>`, skip link, font preloads, GA tag and verification meta; verify `/` renders `lang="en"` and `/es/` renders `lang="es"`.
- [x] 2.2 Build `LanguageToggle.astro` and wire it into the header and mobile dock; verify it switches routes, carries the current hash and is keyboard operable.
- [x] 2.3 Add the first-visit detection script with `localStorage["gm-locale"]`, Spanish-browser detection and no redirect loop; verify a Spanish browser without a preference lands on `/es/`, and a stored choice always wins.
- [x] 2.4 Add localized CV paths and labels to the content model and contact section; verify the English page downloads the English PDF and the Spanish page downloads the Spanish PDF.
- [x] 2.5 Verify no mixed-language interface remains by switching locales on every section and checking navigation, labels, status text, project metadata, CV labels and accessibility text.

## 3. Visual shell and navigation

- [x] 3.1 Build the desktop header with wordmark, section navigation, active-section indication, language toggle and CV action; verify anchor navigation, focus states and the active state while scrolling.
- [x] 3.2 Build the mobile dock with work, stack, about and contact destinations plus the language toggle, respecting safe areas and 44×44 targets; verify at 360px that content is not permanently obscured.
- [x] 3.3 Build the footer with local Valencia time, language toggle, back-to-top and credits; verify the time updates and the links work.
- [x] 3.4 Add the skip link and a consistent `:focus-visible` treatment; verify the first Tab reaches the skip link and every interactive control shows focus.
- [x] 3.5 Build the shared UI primitives `SectionLabel`, `Tag`, `Button`, `MediaFrame` and `ProjectCard`; verify they render in the page and are reused by the sections rather than duplicated.

## 4. Hero, work and media

- [x] 4.1 Build the hero with the full name, Android developer role, Valencia, immediate availability, primary work action, CV action and the GM.OS card with local time and status LED; verify the first viewport contains all of it and no legacy terminal animation.
- [x] 4.2 Build the `SignalWave` canvas with a scroll-linked frequency shift, project-accent color, DPR cap, offscreen/hidden pause and a static poster for reduced motion; verify reduced motion and tab visibility.
- [x] 4.3 Build the work section with Tennis Umpire featured and Karate Sharp, TermTetris and Death Road Protocol in the remaining grid; verify exactly four projects, the in-development badge and no LiberGuardia or Guimor Music.
- [x] 4.4 Apply the media frames: phone stage for Tennis, game frame for Karate, terminal frame for TermTetris and contained terminal frame for Death Road, each with a caption; verify the compositions at desktop and mobile sizes.
- [x] 4.5 Replace raw project `<img>` tags with Astro `<Picture>` AVIF/WebP sources, per-layout `sizes`, explicit aspect ratios, eager featured image and lazy below-fold images; verify the network output and that no layout shift occurs.
- [x] 4.6 Add project links with `rel="noopener noreferrer"`, visible external-link affordance and the existing GitHub/Play destinations; verify each link and its focus state.
- [x] 4.7 Remove the old `Terminal.astro`, `CurrentState.astro` and superseded section components, and confirm no stale imports remain; verify `npm run build` succeeds.

## 5. Stack, experience, about and contact

- [x] 5.1 Build the stack section with a core icon row and grouped “also worked with” lists for Android, backend/data, languages, tools and AI-assisted workflow; verify every group from the content model renders and no proficiency scores appear.
- [x] 5.2 Build the experience timeline with UPV (April–June 2026), Ahora Software (May 2025, one month) and Doctor Phone (April–June 2024); verify all three entries in both locales and that LiberGuardia is not named.
- [x] 5.3 Build the about section with the duotone/halftone portrait, bio, spoken languages and education entries; verify the alt text, the 4:5 crop and that replacing the image file with a larger one keeps the layout coherent.
- [x] 5.4 Build the contact section with email, copy-to-clipboard feedback, GitHub, LinkedIn and the CV download; verify the copy state, the external-link attributes and the per-locale download.
- [x] 5.5 Apply the corrected copy: “realicé”, the official English DAM title, the portrait alt text and the immediate-availability wording; verify both locales read naturally and no placeholder text remains.

## 6. Motion and interaction

- [x] 6.1 Initialize GSAP and ScrollTrigger with cleanup and a reduced-motion bypass; verify the build succeeds and the page is usable before the motion bundle finishes.
- [x] 6.2 Add the hero intro and section reveals with accessible split headings, preserving the full accessible name and never splitting links; verify screen-reader text and reduced-motion final states.
- [x] 6.3 Add the hover/focus micro-interactions: project media scale, accent line, action arrow, magnetic buttons, availability pulse and copy-email confirmation; verify keyboard and touch behavior.
- [x] 6.4 Pause observers, timelines and the waveform when offscreen or hidden, and clean up on navigation; verify with the visibility API and a scroll-away check.
- [x] 6.5 Evaluate Lenis after the performance and accessibility pass; add it only as the sole smooth-scroll engine with ScrollTrigger sync and a reduced-motion bypass, otherwise record that native scroll was kept.

## 7. SEO and discovery

- [x] 7.1 Add unique per-locale titles and descriptions containing the name, Android role, Valencia and immediate availability; verify both pages with `curl`/`grep`.
- [x] 7.2 Add absolute canonical URLs, `hreflang` alternates for English, Spanish and x-default, and Open Graph/Twitter metadata; verify the head of both pages.
- [x] 7.3 Create the 1200×630 OG image, the SVG favicon, a PNG fallback and the Apple touch icon; verify dimensions and that both locales reference them.
- [x] 7.4 Add JSON-LD `Person` data with name, job title, address, URL, GitHub/LinkedIn `sameAs` and known languages; verify the JSON parses and contains no unsupported claims.
- [x] 7.5 Add `public/robots.txt` referencing the generated sitemap and verify the build output includes both locale URLs and allows indexing.
- [x] 7.6 Preserve the Google site verification meta and GA tag; verify they remain in the head of both pages.

## 8. Analytics

- [x] 8.1 Add an analytics helper with `cv_download`, `email_copy`, `outbound_click` and `language_switch` events; verify each event fires with locale/category parameters and no personal data.
- [x] 8.2 Verify analytics never blocks navigation and that the existing GA4 property still loads; check the event payloads in the browser console or GA debug view.

## 9. Integration and release

- [x] 9.1 Responsive pass at 360, 768, 1024 and 1440 widths: verify the hero, work grid, timeline, about and contact have no overflow, clipping or dock overlap.
- [x] 9.2 Accessibility pass: verify keyboard order, focus visibility, one `h1`, landmark structure, heading order, alt text, contrast, 200% zoom and reduced-motion behavior.
- [x] 9.3 Performance pass: verify LCP, CLS, initial JS, font weight and project image weights against the budgets in `design.md`; fix any over-budget item.
- [x] 9.4 Content parity pass: verify both locales contain the same sections, four projects, three internships (including UPV), three education entries, stack groups and contact destinations, with no LiberGuardia or Guimor Music.
- [x] 9.5 SEO pass: verify titles, descriptions, canonical, hreflang, OG/Twitter, JSON-LD, sitemap, robots and favicon on both locales.
- [x] 9.6 Build and preview: run `npm run build` and `astro preview`; verify no broken assets, no stale links and that `/` and `/es/` render correctly.
- [x] 9.7 Deployment check: verify GitHub Pages serves the site at `https://guillermo-mora.github.io` root; if it serves from a subpath, set `base` and update canonical/OG URLs before release.
- [x] 9.8 Update the README with the deployment URL, the image replacement workflow and any deferred items; verify the documented commands and paths.

## Workflow follow-up

- Archive the change after the implementation and review are complete.
- Verify the archived specs and the final deployed URLs.
