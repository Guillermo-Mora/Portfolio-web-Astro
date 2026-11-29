# Proposal

## Why

The portfolio currently spends prime first-viewport space on a decorative GM.OS system card and a moving Doppler waveform instead of the person behind the work. Numbered section labels, numbered project captions, duplicated language controls, a live clock and filler subtitles add visual noise that makes the page harder for a recruiter to scan. The work hierarchy is also implicit: one featured project is large while the other three share equal weight with no explanation, and the experience copy still uses bracketed `[Internship]` labels.

## What Changes

- Put Guillermo's portrait in the hero as the first thing a visitor sees, replacing the GM.OS system card.
- Reuse the same available portrait image for the hero and the About section for now, with independent replaceable slots and appropriate crops.
- Remove the moving Doppler/SignalWave band, the Valencia clock in the hero card and footer, and the "Built with Astro" footer text.
- Remove the "View selected work" hero action; keep the CV download as the hero action.
- Rewrite the hero intro around "native Android developer" in English and Spanish instead of "I build native Android apps".
- Remove every numbered section label (01–06) and every small uppercase section kicker; keep the plain section headings and the separating rules.
- Remove project numbering, project captions, project type labels and the "Featured" label. Keep only the "In development" badge on Tennis Umpire.
- Give project links (GitHub, Play, future links) a treatment visually distinct from technology tags.
- Restructure the work section into a primary group shown large (Tennis Umpire for now, extensible) and a secondary "Mini games" group shown as a row of three with less visual weight.
- Rename section headings and navigation labels so projects, experience and contact are explicit; About and Stack stay on the page but leave the navigation.
- Reduce navigation to Projects, Experience and Contact, with no numbers in the mobile dock.
- Remove the language toggle from both the site footer and the mobile dock; the header remains the single language control.
- Remove the bracketed `[Internship]` wording and the "One-month intensive internship" note from experience entries.
- Remove the filler descriptions under Work and Stack, and drop "Also worked with" from Stack.
- Stop duplicating Android items between the core stack and the secondary groups; add local Ollama, OpenCode, Qwen Coder and Claude Code to the AI-assisted workflow group.
- Replace the DAM "Distinction"/"Distinción" note with a brief honours label that conveys the matrícula de honor (highest average of the cohort).
- Update the localized metadata description so it matches the "native Android developer" positioning.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `portfolio-experience`: the hero, section structure, project hierarchy, navigation, stack, experience and education presentation change.
- `bilingual-content`: hero positioning copy and the number and placement of language controls change in both locales.

## Impact

- Content data: `src/data/portfolio.ts`, `src/i18n/index.ts`.
- Sections: `Hero.astro`, `Work.astro`, `Stack.astro`, `Experience.astro`, `About.astro`, `Contact.astro`.
- Layout and UI: `Header.astro`, `MobileDock.astro`, `Footer.astro`, `ProjectCard.astro`, `MediaFrame.astro`, `Portrait.astro`, `Button.astro`.
- Removed components and scripts: `SystemCard.astro`, `SignalWave.astro`, `scripts/clock.ts`, `scripts/signal.ts`.
- Styles: `src/styles/global.css` for section-label and related rules.
- Specs: `openspec/specs/portfolio-experience/spec.md` and `openspec/specs/bilingual-content/spec.md` receive deltas.
- No route changes, no new dependencies and no changes to the CV files.
