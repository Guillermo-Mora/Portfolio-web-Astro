# Proposal

## Why

The first viewport repeats Tennis Umpire, which already has a full project card lower on the page, and surrounds the identity with three competing palette selectors, numbered kickers and technical metadata. That noise makes the opening screen feel like a dashboard rather than a personal portfolio, and it delays the portrait and the availability message that recruiters actually scan for.

## What Changes

- Replace the Tennis Umpire feature on the right side of the hero with a large portrait. Remove the hero project stage, its in-development chip, its palette pill and its duplicate project link.
- Remove the vertical palette rail and the compact palette bar from the hero. The header palette selector remains the only palette control.
- Keep the location in the hero but remove the `Android · Kotlin · Jetpack Compose` line beside it.
- Move the availability message out of the line above the name and into the introduction block below the name, so it no longer precedes the heading.
- Remove the header CV download button. CV downloads remain available from the hero and contact sections.
- Show only colour swatches in the header palette menu, without project names. Keep accessible names for the swatches.
- Remove the per-project palette indicator from every project card.
- Remove all decorative numbering and kicker text: `Projects · 01`, `02 — Projects`, project card numbers, the mini-games count, `03 — Stack`, `04 — Experience`, `05 — About`, `06 — Contact`, and the visible `Email` and `Elsewhere` labels. Keep the mini-games group heading and the accessible names for contact destinations.
- Remove the green radial glow behind the Tennis Umpire phone image.
- Remove the decorative frame and padding around the TermTetris and Death Road Protocol images so each terminal capture fills its media area.
- Remove the `GM.` wordmark from the footer while keeping the copyright and back-to-top action.
- Remove the location caption and the thin inset line from the About portrait. The portrait image itself stays.
- Keep English and Spanish content equivalent through every removal and relocation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `portfolio-experience`: hero composition, availability placement, palette control locations, project card contents, project media treatment, section heading presentation, contact labels, header actions and footer chrome change.

## Impact

- Components: `Hero.astro`, `Header.astro`, `Footer.astro`, `About.astro`, `Work.astro`, `ProjectCard.astro`, `MediaFrame.astro`, `Portrait.astro`, `Stack.astro`, `Experience.astro`, `Contact.astro`.
- Content and types: `src/data/portfolio.ts` for both locales, including removing unused labels and the hero tech summary.
- Styles: hero grid, portrait layout, media frame treatments, section header spacing and header palette menu.
- No route, metadata, analytics, localization-routing or dependency changes.
- README and PRODUCT references to palette entry points and the footer wordmark may need wording updates at implementation time.
