# Tasks

## 1. Content model and localized copy

- [x] 1.1 Add `src/images/portraits.ts` with independent `heroPortrait` and `aboutPortrait` exports that both reference the current `guillermo-mora-mortes.jpg`; verify both exports resolve by importing them in a scratch check or running `npx astro check`.
- [x] 1.2 Update `src/data/portfolio.ts` types: add `tier` to projects, remove `featured`, `type`, `figure`, `caption`, `note`, the hero system-card fields, `primaryCta`, and the removed footer/stack description fields; verify `npx astro check` lists every consumer that still references a removed field.
- [x] 1.3 Rewrite the English content: native Android role and intro, three navigation items, project tiers and `Mini games` label, section headings, stack groups without duplication, internship role names, DAM honours grade and metadata description; verify no removed strings remain with `rg "I build native Android apps|Also worked with|One-month|Distinction|Where I have worked" src`.
- [x] 1.4 Apply the equivalent Spanish content: `Desarrollador Android nativo`, `Proyectos`, `Experiencia`, `Minijuegos`, `Experiencia laboral`, deduplicated stack, internship role names, `Matrícula de honor` and Spanish metadata; verify with `rg "Creo aplicaciones Android nativas|También he trabajado|Prácticas intensivas|Distinción|Dónde he trabajado" src`.
- [x] 1.5 Update the stack content to remove the Android group and every core item repeated in secondary groups, and set AI-assisted workflow to Local Ollama, OpenCode, Qwen Coder, Claude Code, SDD and DeepSeek in both locales; verify the rendered lists contain each core item once.

## 2. Hero and portrait

- [x] 2.1 Rework `Hero.astro` into identity plus portrait: remove `SystemCard`, `SignalWave` and the "View selected work" button, promote the CV download to the primary action, and drop the `01` eyebrow index; verify the first viewport shows portrait, name, native Android role, availability, location and CV action.
- [x] 2.2 Extend `Portrait.astro` with `hero` and `about` variants plus loading/fetch-priority pass-through; render the hero portrait eagerly with `fetchpriority="high"` and keep the about portrait lazy; verify the built HTML contains responsive AVIF/WebP sources and a reserved 4:5 aspect ratio.
- [x] 2.3 Update hero layout styles so the portrait follows the identity block on mobile and sits in the right column on desktop; verify at 360px and 1440px that no content overflows and the portrait is not cropped through the face.
- [x] 2.4 Update both locale metadata descriptions to the native Android developer positioning; verify each built page's `<meta name="description">` matches its locale.

## 3. Projects and project cards

- [x] 3.1 Group `Work.astro` by `tier`: primary projects use the large layout and secondary projects use the three-column grid under the localized mini-games label; verify exactly one primary card and three secondary cards in both locales.
- [x] 3.2 Remove project type, featured label, figure number and caption from `ProjectCard.astro`; keep only the in-development badge on Tennis Umpire; verify no card shows a number, type, "Featured" or caption.
- [x] 3.3 Remove the `<figcaption>` and `figure`/`caption` props from `MediaFrame.astro`; verify every project image still renders inside a semantic figure without visible caption text.
- [x] 3.4 Add a `link` variant to `Button.astro` and use it for project links: text-style action with accent label, external-link icon, hover/focus underline and a 44px minimum target; verify GitHub/Play links look different from pill technology tags and remain keyboard operable.
- [x] 3.5 Rename the projects heading and remove the work description in both locales; verify the section reads "Selected projects" / "Proyectos seleccionados" with no subtitle.

## 4. Section chrome, stack, experience and education

- [x] 4.1 Remove `SectionLabel` from every section and delete `SectionLabel.astro` plus `.section-label*` rules in `global.css`; verify `rg "SectionLabel|section-label" src` returns nothing and no section shows an index or kicker.
- [x] 4.2 Update `Stack.astro` to drop the "Also worked with" heading and stack description, and render the deduplicated groups directly under the core set; verify no core Android item appears twice and the AI group lists the four requested tools.
- [x] 4.3 Update `Experience.astro` and the experience data: use natural internship role names, remove the `note` rendering and the one-month note, and set the heading to "Work experience" / "Experiencia laboral"; verify no square brackets or extra internship badge remain.
- [x] 4.4 Update the DAM education grade to the honours wording and remove "Distinction"/"Distinción"; verify the DAM entry reads as a matrícula de honor/highest honours and the other grades are unchanged.
- [x] 4.5 Keep the About section on the page with its own portrait slot and remove its section label; verify About still renders with bio, languages and education but is absent from the navigation.

## 5. Navigation, footer, mobile dock and removed systems

- [x] 5.1 Reduce `content.navigation` to projects, experience and contact, rename the work section id to `projects` and keep a hidden `#work` alias; verify the desktop header and mobile dock expose exactly three destinations and active state still tracks them.
- [x] 5.2 Remove the numeric index and `LanguageToggle` from `MobileDock.astro` and switch its grid to three columns; verify the dock shows three unnumbered links and no language control at mobile widths.
- [x] 5.3 Remove the clock, "Built with Astro" credit and `LanguageToggle` from `Footer.astro`; verify the footer shows only credits, back-to-top and no duplicate language control.
- [x] 5.4 Delete `SystemCard.astro`, `SignalWave.astro`, `src/scripts/clock.ts` and `src/scripts/signal.ts`, and remove `initClocks`/`initSignalWave` from `Layout.astro`; verify `rg "SystemCard|SignalWave|initClocks|initSignalWave|data-clock|data-signal-wave" src` returns nothing and the page logs no errors.
- [x] 5.5 Remove the hero system-card and waveform styles left behind in `Hero.astro` and `global.css`; verify no unused `.hero__system`, `.signal-wave` or system-card selectors remain.

## 6. Integration verification

- [x] 6.1 Run `npx astro check` and `npm run build`; verify both complete without type or build errors.
- [x] 6.2 Preview both `/` and `/es/` and verify the hero portrait, project grouping, stack, experience, about, contact, header nav, footer and mobile dock in both locales.
- [x] 6.3 Verify the single header language control switches locale while preserving the current section anchor, and that neither footer nor mobile dock contains a language control.
- [x] 6.4 Check accessibility and performance: one `h1`, descriptive portrait alternative text, visible keyboard focus on every action, 44px touch targets in the mobile dock, and an eager responsive hero portrait.
- [x] 6.5 Run `openspec validate refine-portfolio-presentation` and confirm the change is valid.

## Workflow follow-up

- Archive the change after review and after the tasks above are complete.
- Replace the hero and about portrait files independently when the final photographs are ready.
