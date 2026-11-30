# Tasks

## 1. Portrait and About

- [x] 1.1 Add a `variant` prop (`"hero" | "about"`) to `Portrait.astro`, remove the `location` prop, the location plate and the `portrait__tint::after` inset line, and update `About.astro` to stop passing `location`; verify with `npm run check` and confirm the About markup contains no caption or inset-border element.
- [x] 1.2 Keep the About portrait at its 400px maximum and lazy loading while giving the hero variant responsive widths, a right-column `sizes` value, eager loading and high fetch priority; verify both variants render one portrait each with no layout overflow at desktop and mobile widths.

## 2. Hero

- [x] 2.1 Remove the palette rail, the Tennis Umpire stage, the stage seed pill, the stage link, the small avatar row and the `Android · Kotlin · Jetpack Compose` summary from `Hero.astro`; verify `grep` finds no `tennisPhones`, `SeedDots`, `projectLink` or `core` references in the hero and `npm run check` passes.
- [x] 2.2 Place the hero portrait in the right column using the new Portrait variant, keep the location in the identity column, and move the availability pill below the intro paragraph; verify the first viewport shows the name before the availability text and no availability element appears above the `<h1>`.
- [x] 2.3 Collapse the hero to one column below 900px with the identity first and the portrait after it, and keep the desktop minimum-height clamp; verify the layout at 1440px, 900px, 390px and with reduced motion enabled.
- [x] 2.4 Remove `SeedDots.astro` if no reference remains, and confirm with `grep -rn "SeedDots" src` that the component is unused before deleting it.

## 3. Header and Footer

- [x] 3.1 Remove the CV download button, the `Button` import, the `cvFile` computation and the `appbar__cv` styles from `Header.astro`; verify the header renders no download control while the hero and contact CV actions remain.
- [x] 3.2 Convert the header palette menu to a compact swatch grid with no visible project names, no menu heading and no check icon, keeping an `aria-label` on each swatch and the active ring; verify the menu shows only colours visually and announces a palette choice through a screen reader.
- [x] 3.3 Remove the `GM.` wordmark from `Footer.astro` and its styles, leaving the copyright and back-to-top action; verify the footer contains no wordmark and no clock, build credit or language control.

## 4. Projects and Media

- [x] 4.1 Remove the project ordinal and the palette button from `ProjectCard.astro`, keep the in-development chip only when applicable, and keep the existing reveal delay; verify a card with no badge starts with its title and no card shows a palette control.
- [x] 4.2 Merge the terminal frame kinds in `ProjectFrame` and set Death Road Protocol to `"terminal"` in both locales; verify `grep -rn "terminal-contained" src` returns nothing.
- [x] 4.3 Update `MediaFrame.astro`: use a flat neutral stage for the phone capture with no seed gradient, keep the game treatment, make the terminal capture full-bleed with no padding, inset screen or scanlines, and remove the scanline markup and styles; verify TermTetris and Death Road fill their 16:10 media area and Tennis Umpire has no coloured glow.
- [x] 4.4 Update the terminal image widths in `ProjectCard.astro` for the larger full-bleed slot and verify `npm run check` plus a production build show no missing-image or type errors.
- [x] 4.5 Remove the `02 — Projects` kicker and the mini-games count from `Work.astro` while keeping the localized mini-games heading; verify no section index or count is visible and the heading remains in both locales.

## 5. Section Labels and Content Model

- [x] 5.1 Remove the numbered kicker paragraphs from `Stack.astro`, `Experience.astro`, `About.astro` and `Contact.astro`; verify no section shows a `03`, `04`, `05` or `06` index and `npm run check` passes.
- [x] 5.2 Remove the visible `Email` and `Elsewhere` labels from `Contact.astro`, keep the email link's combined accessible name, and add `aria-label={content.contact.linksLabel}` to the links list; verify the labels are not visible while a screen reader still announces both destinations.
- [x] 5.3 Remove the now-unused `label` fields from the `work`, `stack`, `experience`, `about` and `contact` objects in `PortfolioContent` and both locale objects in `src/data/portfolio.ts`, keeping `work.secondaryLabel`, `contact.emailLabel` and `contact.linksLabel`; verify with `grep -rn "content\\.\\(work\\|stack\\|experience\\|about\\|contact\\)\\.label\\b" src` and `npm run check`.

## 6. Integration Verification

- [x] 6.1 Run `npm run check` and `npm run build`; verify both commands succeed and the static output is written to `dist/`.
- [x] 6.2 Start the site with `astro dev --background`, review `/` and `/es/` at desktop and mobile widths, and verify the hero order, location, availability, large portrait, palette-only header and footer chrome.
- [x] 6.3 Review light and dark themes plus reduced motion, and verify the header palette, theme and language controls remain keyboard reachable with visible focus while the CV button is absent.
- [x] 6.4 Review the project section in both locales and verify Tennis Umpire has no glow, both terminal captures fill their media area, no project shows a palette indicator or ordinal, and the in-development badge still appears only on Tennis Umpire.
- [x] 6.5 Verify English and Spanish content remains equivalent after the label removals, and confirm no visible `Email`, `Elsewhere`, `Projects · 01`, `02 — Projects`, `03 — Stack`, `04 — Experience`, `05 — About` or `06 — Contact` text remains.

## Workflow follow-up

- Archive the change after review and verification are complete.
- Verify the archived specs reflect the updated hero, media, header, footer and section behavior.
