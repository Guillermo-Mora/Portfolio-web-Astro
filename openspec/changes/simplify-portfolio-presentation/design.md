# Design

## Context

See `proposal.md` for motivation and `specs/portfolio-experience/spec.md` for the behavior contract.

The current hero is a three-column grid: a vertical palette rail, the identity column, and a Tennis Umpire feature stage. The identity column also carries a small circular avatar, the location, an `Android · Kotlin · Jetpack Compose` summary and a second palette control. Project cards and the hero stage each add another palette button. `Portrait.astro` is shared by the hero avatar and the About section, and carries a location plate plus an inset border. `MediaFrame.astro` gives the phone capture a seeded radial glow and gives terminal captures a framed, padded screen with scanlines.

All copy is bilingual in `src/data/portfolio.ts`, and `scripts/theme.ts` listens for `[data-seed-option]` buttons anywhere on the page.

## Goals / Non-Goals

**Goals:**
- Make the first viewport person-first: identity and a large portrait, with no duplicate project feature.
- Keep one palette entry point in the header and remove the palette controls from the hero, hero stage and project cards.
- Remove decorative numbering, kicker labels, the header CV button, the footer wordmark and the About portrait overlays.
- Give the terminal captures an edge-to-edge treatment and remove the seeded glow behind the phone capture.
- Preserve bilingual parity, keyboard access, visible focus, reduced motion and the existing theme persistence.

**Non-Goals:**
- Redesigning the overall type scale, colour system, section order or navigation destinations.
- Removing CV downloads from the hero or contact section.
- Changing routes, metadata, analytics events or the language-routing contract.
- Cropping or replacing the portrait asset. The owner will replace it if the resolution or aspect ratio needs adjustment.

## Decisions

### Reuse `Portrait` with a hero variant instead of a one-off hero image

`Portrait.astro` already provides responsive AVIF/WebP output, a 4:5 frame and object-position control. Add a `variant` prop (`"hero" | "about"`) that selects widths, `sizes`, maximum width and priority. The hero variant fills the right column with eager loading and high fetch priority; the About variant keeps its current 400px cap and lazy loading. Remove the `location` prop, the `portrait__plate` caption and the `portrait__tint::after` inset border from the shared component.

Alternative considered: inline `<Picture>` in `Hero.astro`. Rejected because it would duplicate the responsive-image setup and drift from the About portrait treatment.

### Make the hero a two-column identity/portrait grid

Remove the palette rail column and the project stage. Use `grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr)` with the portrait aligned to the right on desktop. Below 900px, collapse to a single column with the identity first and the portrait after it. Keep the existing minimum hero height clamp so the portrait does not collapse on short laptop screens.

Remove the small circular avatar row. Replace it with a status row below the intro paragraph that holds the location and the existing availability pill. The availability message no longer appears above the `<h1>`. Keep the location text from `content.hero.location`; remove the `core` computation and the technology list.

Alternative considered: keep the avatar and add the large portrait. Rejected because the first viewport would show the same person twice and add visual noise.

### Centralize palette selection in the header

The header keeps the palette `<details>` control. Change its menu from labelled rows to a compact grid of circular swatch buttons. Remove the visible "Palette" menu heading, project names and check icon; mark the active swatch with a CSS ring. Add `aria-label={`${content.theme.usePalette}: ${seed.label}`}` to every button so the project-derived palette still has an accessible name.

Remove `SeedDots` from the hero and remove the per-project palette button from `ProjectCard`. `scripts/theme.ts` can keep its generic `[data-seed-option]` listener; the only remaining controls are the header swatches. Delete `SeedDots.astro` if no reference remains after the hero edit.

Alternative considered: keep the project palette buttons as a secondary shortcut. Rejected because the owner asked for project palette indicators to disappear and for only the colours to remain in the header.

### Remove decorative text at its source

Remove the `.micro` kicker paragraphs from Work, Stack, Experience, About and Contact, the project ordinal from `ProjectCard`, and the mini-games count from `Work`. Remove the visible email and link-group labels from `Contact`, but keep `emailLabel` and `linksLabel` in the data as accessible names: the email link keeps its combined `aria-label`, and the links list gets `aria-label={content.contact.linksLabel}`.

Drop the now-unused `label` fields from the `work`, `stack`, `experience`, `about` and `contact` content objects and the `PortfolioContent` interface. Keep `work.secondaryLabel` because the mini-games heading remains.

Alternative considered: hide the labels with CSS. Rejected because hidden-but-present labels still pollute the DOM, and removing them from the typed content prevents future accidental reuse.

### Merge the two terminal media treatments and remove the phone glow

Change `ProjectFrame` to `"phone" | "game" | "terminal"` and set Death Road Protocol to `"terminal"` in both locales. In `MediaFrame.astro`:

- Phone: flat neutral `--surface-container-high` stage, no radial gradient, no seed tint; keep the existing drop shadow and `object-fit: contain`.
- Game: keep the seeded tint, bottom fade and key-art treatment.
- Terminal: remove padding, inset screen radius, background and scanline overlay; use a full-bleed `object-fit: cover` capture with `image-rendering: pixelated` for terminal text. Keep only the outer rounded media frame.

Remove the scanline markup and styles. Update terminal image widths in `ProjectCard` so the larger rendered slot still receives an appropriate source.

Alternative considered: keep `terminal-contained` and only change its padding. Rejected because both terminal captures now need the same edge-to-edge treatment and the extra variant would be dead configuration.

### Keep layout adjustments local to the affected components

Section headers already use `section-head` with a single heading after the kicker is removed; no shared CSS change is required. Footer keeps the copyright and back-to-top row but drops the wordmark markup and styles. Header drops the CV button and its responsive hide rule. About keeps the portrait block but stops passing a location.

## Risks / Trade-offs

- **Large portrait dominates the first viewport** → Cap the portrait with the 4:5 frame, `object-fit: cover`, and the existing hero height clamp; collapse to a single column below 900px.
- **Removing the hero project feature hides the in-development signal from the first screen** → The Tennis Umpire card below still carries the in-development badge and the project links.
- **Full-bleed terminal `cover` can crop terminal edges** → Center the crop and keep the stage at 16:10; the owner can replace the captures if a particular frame needs different framing.
- **Colour-only header palette is less self-explanatory** → Keep the trigger's palette label, per-swatch accessible names and the active ring; the swatch itself remains the affordance.
- **Removing labels from the content model can leave stale references** → Run `npm run check` after the data edits and search for removed field names before building.
- **Project-derived palette names remain in accessible labels** → This is intentional: visual names are gone, but screen-reader users still hear which palette they are choosing.

## Migration Plan

No data or route migration. The change is a static component and content update:

1. Update both locale objects and the shared types.
2. Update the hero, header, footer, About, Work, ProjectCard and MediaFrame components.
3. Run `npm run check` and `npm run build`.
4. Deploy the rebuilt static output as usual. Roll back by reverting the change if the first viewport or media treatments need to be restored.

## Open Questions

None. The owner explicitly delegated the portrait resolution and aspect-ratio decision.
