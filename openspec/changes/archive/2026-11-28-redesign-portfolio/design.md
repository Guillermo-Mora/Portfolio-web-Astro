# Design

## Context

See `proposal.md` for motivation. The current site is a static Astro 7 project with two hand-duplicated locale pages (`/` and `/es/`), a terminal-themed component set, local JetBrains Mono, project screenshots of uneven quality and a 128×128 portrait. It has no CSS token system, no shared content model, no language preference control, no meaningful SEO metadata and no image optimization for project media.

Constraints that shape this design:

- Static output, no backend or adapter; the public URL is `https://guillermo-mora.github.io`.
- Existing URLs `/` and `/es/` and existing section anchors should keep working.
- The current portrait and project screenshots are reused; the portrait will be replaced later by a higher-resolution or full-body image without a layout change.
- The confirmed content set is four projects (Tennis Umpire, Karate Sharp, TermTetris, Death Road Protocol) and three internships (UPV, Ahora Software, Doctor Phone). LiberGuardia and Guimor Music are out.
- The visual direction is Doppler: Android-native typography, a signal/telemetry motif, editorial discipline and warm restraint. It is not a literal Android app mockup and not a terminal theme.

## Goals / Non-Goals

**Goals:**

- Make the work the first proof a recruiter sees, while keeping the full profile available.
- Give the site one ownable visual idea that connects Android craft, the terminal projects and the “Digital Doppler” name.
- Make English and Spanish structurally identical and impossible to drift.
- Leave the site faster, more accessible and more discoverable than it is today.
- Keep the current content and links; add only what the user confirmed.

**Non-Goals:**

- No Three.js scene, WebGL shader or 3D world. The signature motion is a 2D canvas waveform.
- No new backend, CMS, database, contact form or authentication.
- No separate case-study routes for each project.
- No invented metrics, clients, testimonials or proficiency scores.
- No redesign of the CV PDFs.
- No replacement of the current screenshots or portrait as part of this change.

## Decisions

### 1. Art direction: Doppler, with warmth and editorial rigor

The page is composed as a precise instrument, not a terminal. The reference points are Android's Material 3 Expressive language (tonal surfaces, large shapes, spring-like motion, edge-to-edge composition) and an editorial portfolio (oversized type, hairline rules, figure numbers, generous margins).

The signature elements are:

- A scroll-linked **Doppler waveform** in the hero and at section boundaries. It compresses and expands with scroll, shifts color to the active project accent and is static under reduced motion.
- A **GM.OS card** in the hero with local Valencia time, availability LED, role, core stack, “now building” project and the two primary actions. It replaces the generic planning/coding/testing terminal.
- **Project chapters** with a shared editorial rhythm and a per-project accent, media frame and figure number.
- A **warm bone text** palette rather than cold white, and a **signal lime** accent used sparingly. This keeps the dark theme from reading as generic neon-on-black.

Alternatives considered: the light “Pocket” Material direction was rejected as the primary because it can read as a Google demo and makes the dark project screenshots harder to frame; the paper “Spec” direction was rejected as the primary because it weakens the Android signal. Both contribute details: Pocket's availability card and rounded media frames, Spec's mono labels and figure numbering.

### 2. Information architecture and composition

The page order is:

```text
HERO        name, role, availability, location, GM.OS, waveform
WORK        Tennis Umpire featured; Karate Sharp, TermTetris, Death Road
STACK       core stack with icons; grouped “also worked with”
EXPERIENCE  UPV, Ahora Software, Doctor Phone
ABOUT       bio, portrait, languages, education
CONTACT     email, GitHub, LinkedIn, CV download
FOOTER      language, local time, credits
```

Composition rules:

- 12-column grid, max width 1280px, edge margins `clamp(20px, 5vw, 64px)`, 24px gutters.
- Hero: name spans 7 columns; GM.OS spans 4 and sits on the right; waveform runs full width below.
- Work: featured project full width; the remaining three cards in a 3-column row on desktop, 2 columns on tablet and 1 on mobile.
- Stack and Experience: 3-column label rail + 9-column content on desktop; single column on mobile.
- About: 4-column portrait + 7-column text with a 1-column gap; portrait is 4:5.
- Contact: oversized type, one primary email action, secondary links.
- Section spacing `clamp(80px, 12vw, 160px)`; no repeated identical card grids.

The existing anchor IDs `#about`, `#experience`, `#projects`, `#education` and `#connect` are preserved as aliases so external deep links keep working. New IDs such as `#work` and `#stack` are added for the new navigation. The nav labels can change without breaking URLs.

### 3. Design tokens

```css
--color-bg: #080A09;
--color-surface: #101412;
--color-surface-raised: #171C19;
--color-line: #2A322D;
--color-text: #F2F0E9;
--color-text-muted: #9AA69E;
--color-signal: #C6F24E;
--color-ice: #7CE0C3;
--color-android: #8AB4F8;
--color-karate: #FF7A45;
--color-term: #FFC857;
--color-deathroad: #6FE7FF;

--font-display: "Roboto Flex", "Helvetica Neue", Arial, sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

--text-xs: 0.6875rem;
--text-sm: 0.8125rem;
--text-base: 1rem;
--text-lg: 1.25rem;
--text-xl: clamp(1.5rem, 2.5vw, 2rem);
--text-2xl: clamp(2rem, 4vw, 3.5rem);
--text-3xl: clamp(2.75rem, 6vw, 5.5rem);
--text-hero: clamp(3.5rem, 9vw, 8.5rem);

--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-5: 1.5rem;
--space-6: 2rem;
--space-7: 3rem;
--space-8: 4rem;
--space-9: 6rem;
--space-10: 8rem;

--radius-sm: 6px;
--radius-md: 14px;
--radius-lg: 24px;
--radius-pill: 999px;

--duration-fast: 180ms;
--duration-base: 320ms;
--duration-slow: 640ms;
--ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
```

Roboto Flex is used because it is the variable Android system typeface; the width axis gives the hero an engineered, ownable voice without a novelty display face. JetBrains Mono carries labels, dates, figure numbers and telemetry. The body stays at readable sizes; the hero uses tight tracking and a 0.92 line height.

Contrast targets: body text on background ≥ 7:1, muted text ≥ 4.5:1, large text ≥ 3:1. The lime accent is never used for long body copy.

### 4. Content architecture

A single typed module is the source of truth:

```text
src/data/portfolio.ts
  export type Locale = "en" | "es";
  export interface PortfolioContent { ... }
  export const en: PortfolioContent = { ... };
  export const es: PortfolioContent = { ... };
```

Both objects satisfy the same interface. Navigation labels, section titles, project copy, experience, education, stack, contact, CV paths, availability and metadata live in the module. Components receive the active content object; they never hard-code a locale string.

Project images are mapped by project slug rather than by array index, so reordering the project list cannot attach the wrong screenshot. The four project records are:

| Slug | Type | Image | Links |
|---|---|---|---|
| `tennis-umpire` | Android app, in development | Tennis Umpire 3-phone screenshot | GitHub |
| `karate-sharp` | Game | Karate Sharp key art | GitHub, Play |
| `term-tetris` | Terminal game | TermTetris terminal capture | GitHub |
| `death-road-protocol` | Terminal game | Death Road capture | GitHub |

The UPV experience summary stays generic: “Designed and built a full-stack application from scratch to manage teacher absences and on-call shifts.” It does not name LiberGuardia. Ahora Software is labeled “May 2025 · 1 month” in English and “Mayo 2025 · 1 mes” in Spanish. Availability is “Available immediately for junior roles and internships” / “Disponible inmediatamente para puestos junior y prácticas.”

### 5. Locale routing and language control

- English stays at `/`; Spanish stays at `/es/`.
- A `LanguageToggle` component switches routes and writes `localStorage["gm-locale"]`.
- A tiny inline script in `<head>` handles first-visit detection: if a stored preference exists, it redirects to the matching locale; if not, it redirects Spanish-preferring browsers to `/es/` and everyone else to `/`. It runs once and uses `location.replace` to avoid history noise.
- After an explicit choice, the site never overrides the stored preference. This fixes the current trap where a Spanish browser cannot stay on the English page.
- On switch, the current hash is carried across (`#projects` → `/es/#projects`), and the target section is focused or scrolled into view.
- `<html lang>` is set per route. The layout emits `hreflang` alternates and `og:locale`; the canonical URL is absolute.
- The toggle is a two-option segmented control with a sliding pill. It is keyboard operable, has visible focus and exposes the active language with `aria-pressed` or `aria-current`.
- UI copy, labels, status text, alt text and CV labels all come from the content module, so a mixed-language page is a type error rather than a review miss.

Alternative considered: a client-side dictionary switch without route changes. Rejected because it weakens shareability, SEO and deep links, and because the project already has locale routes.

### 6. Media treatment

Every project gets a deliberate frame, not a raw screenshot:

- **Tennis Umpire**: phone stage. The existing 16:9 image of three phones sits on a dark radial gradient with a hairline frame and a caption. This is the featured, eagerly loaded image.
- **Karate Sharp**: game frame. The key art fills a 16:9 frame with a thin orange edge and an optional “Play” affordance. The art is strong enough to breathe.
- **TermTetris**: terminal frame. The capture is cropped to the terminal window, placed on a dark green/amber phosphor backdrop with a very low-opacity scanline overlay. The desktop wallpaper is removed from the composition.
- **Death Road Protocol**: terminal frame. Because the source is 723×394, the image is contained rather than stretched, on a dark starfield/gradient stage with a terminal chrome. A pixelated rendering mode is acceptable here because the source is a terminal game.

The portrait uses a 4:5 frame at roughly 320–400px wide with `object-fit: cover` and a configurable `object-position`. A duotone/halftone treatment and a fine grain overlay make the current 128×128 file look intentional; a higher-resolution or full-body replacement will simply look sharper. The frame, crop and caption are independent of the image dimensions. The alt text is “Portrait of Guillermo Mora Mortes” / “Retrato de Guillermo Mora Mortes”.

All project images use Astro's `<Picture>` with AVIF and WebP sources, explicit aspect ratios, `sizes` per layout and `loading="lazy"` below the fold. The featured image is eager with high fetch priority. The current raw `<img src={...}>` pattern is removed.

### 7. Motion system

- **GSAP + ScrollTrigger** for the hero intro, section reveals and the scroll-linked waveform. CSS handles hover, focus and simple state transitions.
- **No Three.js.** The waveform is a 2D canvas with a small number of points and a bounded draw loop. This keeps the signature effect under a few kilobytes and avoids WebGL fallbacks.
- **No Lenis initially.** Native scroll is the baseline. If the finished page feels too abrupt, Lenis may be added as the sole smooth-scroll engine, connected to ScrollTrigger and fully bypassed under reduced motion. It is not a requirement.
- Hero intro: name lines reveal with a masked stagger; GM.OS rows stagger by 45–70ms; the waveform draws once. Navigation and primary actions are usable before the animation completes.
- Scroll: section labels and headings reveal with a short mask; project media translate/clip by less than 5%; the waveform frequency shifts with progress and the active project accent.
- Hover/focus: project media scales to at most 1.02, an accent line draws, and the action arrow shifts. Buttons may have a small magnetic offset on fine pointers.
- `prefers-reduced-motion: reduce` renders final states immediately: static waveform poster, no parallax, no scroll reveals, no magnetic movement.
- The waveform and any canvas pause when offscreen or when `document.visibilityState` is hidden. Observers and timelines are cleaned up on navigation.

### 8. Accessibility

- One `<h1>` with the full name; `<h2>` per section; `<h3>` per project. No skipped levels.
- `<header>`, `<nav>`, `<main id="main">`, `<section aria-labelledby>`, `<footer>` landmarks. A skip link is the first focusable element.
- Visible `:focus-visible` outline using the signal color, with offset; never remove focus without a replacement.
- Touch targets at least 44×44 CSS pixels; mobile dock items include visible labels, not icon-only controls.
- Descriptive alt text for the portrait and project images; the waveform canvas and decorative rules are `aria-hidden="true"`.
- Split headings keep an accessible full name: the visible split spans are `aria-hidden`, and the heading carries the complete text or a visually hidden copy. Links and meaningful inline markup are never split.
- The language toggle exposes the active language and has a clear accessible name in both languages.
- The project links include `rel="noopener noreferrer"` and a visible external-link affordance.
- Reduced motion, 200% zoom, keyboard-only use and screen-reader order are part of the acceptance pass.

### 9. SEO and discovery

- `astro.config.mjs` sets `site: "https://guillermo-mora.github.io"`.
- Each locale has a unique title and description containing name, Android role, Valencia and availability.
- Canonical: `https://guillermo-mora.github.io/` and `https://guillermo-mora.github.io/es/`.
- Alternates: `en`, `es` and `x-default` (English).
- Open Graph and Twitter card metadata with localized title/description, `og:locale`, URL and a shared 1200×630 brand image. The image is language-neutral (name, role, phone crop) so one asset serves both locales; the preview text is localized.
- JSON-LD `Person`: name, job title, address (Valencia, ES), URL, GitHub and LinkedIn `sameAs`, known languages (es, ca, en), portrait image and a short description.
- `@astrojs/sitemap` generates the sitemap; `public/robots.txt` allows indexing and references the generated sitemap index.
- `public/favicon.svg` is a GM monogram with a signal dot; a PNG fallback and an Apple touch icon are provided. The current JPEG-in-`.ico` is removed.
- The existing Google site verification meta and GA tag are preserved.

### 10. Performance

Budgets:

- LCP < 2.0s on a throttled 4G connection.
- CLS < 0.05.
- Initial JS < 150KB gzip; GSAP/ScrollTrigger loaded after the page is interactive.
- Fonts < 250KB total, Latin subset, WOFF2, `font-display: swap`, preload the display face, metric-matched fallback to limit shift.
- Project images < 200KB each at their rendered size; AVIF primary, WebP fallback.
- Total initial page weight < 1.2MB.

Implementation choices:

- Self-host Roboto Flex and JetBrains Mono WOFF2 files; no runtime Google Fonts request.
- Astro `<Picture>` for project media; explicit width/height or aspect-ratio wrappers; lazy loading below the fold.
- Plain CSS with tokens and scoped Astro styles; no Tailwind or CSS-in-JS runtime.
- Motion code is split from the critical path and initialized after the hero is readable.
- The waveform caps device pixel ratio at 2 and pauses offscreen/hidden.
- No continuous offscreen animation, no large blur layers, no video.

### 11. Analytics

Keep GA4 (`G-HBXR94MSPB`) and add event calls:

| Event | Parameters |
|---|---|
| `cv_download` | `locale`, `file` |
| `email_copy` | `locale` |
| `outbound_click` | `link_category` (github, linkedin, play, project), `project` slug where applicable |
| `language_switch` | `from`, `to` |

No email address, name or free-text content is sent. Event calls are best-effort and never block navigation. The GA tag remains in the head with the existing verification meta.

### 12. Component and file architecture

```text
src/
  data/
    portfolio.ts
  i18n/
    index.ts
  components/
    layout/
      Header.astro
      MobileDock.astro
      Footer.astro
      SkipLink.astro
    sections/
      Hero.astro
      Work.astro
      Stack.astro
      Experience.astro
      About.astro
      Contact.astro
    ui/
      Button.astro
      Tag.astro
      SectionLabel.astro
      ProjectCard.astro
      MediaFrame.astro
      SignalWave.astro
      SystemCard.astro
      LanguageToggle.astro
      Portrait.astro
  layouts/
    Layout.astro
  pages/
    index.astro
    es/index.astro
  styles/
    tokens.css
    global.css
  scripts/
    motion.ts
    signal.ts
    analytics.ts
    language.ts
```

`Layout.astro` owns `<html lang>`, metadata, fonts, skip link and the global shell. `index.astro` and `es/index.astro` import their locale content and pass it to the shared section components. `Terminal.astro` and `CurrentState.astro` are removed; their useful ideas are absorbed into `MediaFrame` and the availability chip.

Dependencies: GSAP and ScrollTrigger; `@astrojs/sitemap`; `astro-icon` with Simple Icons and Solar icon sets (build-time SVGs, no runtime request). Fonts are self-hosted files, not a runtime package. No Tailwind, no React, no Three.js.

Alternative considered: Astro content collections. Rejected for this small two-locale site because a typed module gives the same parity guarantee with less ceremony; collections would add schema and querying overhead without a content-editing workflow.

### 13. Migration plan

1. Add `site` to `astro.config.mjs`, the token/font layer and the shared layout metadata. Keep the existing pages working until the new components are ready.
2. Create the typed content module and i18n helpers; verify both locales satisfy the interface.
3. Build the new sections and UI components, starting with the hero, work and contact; remove the terminal hero and the old section components once the new page composes.
4. Add media frames, image optimization, the waveform and the motion layer.
5. Add the language toggle and preference script; verify no redirect loop and that stored choices win.
6. Add SEO assets: favicon, OG image, JSON-LD, sitemap, robots, canonical/hreflang.
7. Add analytics events and verify they fire without PII.
8. Run the acceptance pass: build, responsive sizes (360/768/1024/1440), keyboard, screen-reader order, reduced motion, 200% zoom, image budgets, metadata and hreflang.
9. Deploy the static build to GitHub Pages. If the site is served from a subpath rather than the domain root, set `base` and update canonical/OG URLs before release.

Rollback is a git revert of the change; there is no data migration, backend state or URL removal. Existing anchors are preserved.

## Risks / Trade-offs

- **Low-resolution portrait** → Use a duotone/halftone treatment and a replacement-tolerant 4:5 slot; a higher-resolution file improves the same layout without redesign.
- **Uneven project screenshots** → Frame each by type, crop the TermTetris desktop capture to the terminal, contain the low-resolution Death Road capture, and keep the Tennis and Karate art as the strongest visual anchors. Better captures can be dropped in later.
- **Dark theme with dark screenshots** → Use frames, captions, hairlines and project accents to separate media from the page; keep the text contrast high.
- **Motion and JS weight** → 2D canvas instead of Three.js, GSAP loaded after the hero is readable, no Lenis initially, reduced-motion final states, and a hard JS budget.
- **Font loading shift** → Self-hosted WOFF2, preload, `font-display: swap`, Latin subset and metric-matched fallbacks.
- **Locale drift** → One typed content object per locale; a missing section or project is a type error, and the acceptance pass compares both pages.
- **Auto-detect trap** → Store explicit choices and never override them; the toggle is always available.
- **GitHub Pages URL/base** → Use `site: "https://guillermo-mora.github.io"` and root-relative URLs; verify during deployment whether the site is served at the root or a subpath.
- **Analytics privacy** → Send only event categories and locale; never send email addresses or free text.
- **Overdesign vs. clarity** → Work-first order, visible titles and links, no hover-only information, and a 5-second recruiter check before release.

## Open Questions

- The exact art of the 1200×630 OG image can be finalized during implementation; its dimensions, content and language-neutral role are fixed.
- Whether to add Lenis after the performance and accessibility pass is deferrable; the baseline is native scroll.
- The higher-resolution or full-body portrait will arrive later; the slot and treatment are designed to accept it without a layout change.
- If GitHub Pages serves the site from a subpath instead of the domain root, the base path and canonical URLs need a small deployment adjustment; this is a release check, not a design change.
