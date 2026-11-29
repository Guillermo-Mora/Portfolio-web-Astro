# Design

## Context

See `proposal.md` for motivation. The current implementation is a single Astro page rendered twice from `src/data/portfolio.ts` and `src/i18n/index.ts`. Sections are separate components under `src/components/sections/`; the header, footer and mobile dock under `src/components/layout/`. Two decorative systems are wired into the hero: `SystemCard.astro` (GM.OS card with live clock) and `SignalWave.astro` (Doppler canvas), backed by `src/scripts/clock.ts` and `src/scripts/signal.ts`.

Project data currently carries `type`, `featured`, `figure` and `caption`, and every project renders through the same `ProjectCard`/`MediaFrame` pair. Section identity comes from a shared `SectionLabel` component with a numeric index. The portrait already exists at `src/images/guillermo-mora-mortes.jpg` and is used only by the About section.

## Goals / Non-Goals

**Goals:**

- Make the portrait the first-viewport anchor and remove the GM.OS card and Doppler band.
- Make the project hierarchy explicit and extensible: a primary group that can grow, and a secondary mini-games group.
- Reduce decorative metadata so each section is identified by one clear heading.
- Keep the page bilingual and keep one language control.
- Keep the existing Astro component structure and data-driven content model.

**Non-Goals:**

- No new routes, no CMS, no new dependencies.
- No redesign of the contact section, CV files, analytics, SEO routes or motion engine.
- No permanent decision about the final hero photograph or its crop; the user will replace it later.

## Decisions

### 1. Two independent portrait slots backed by one file for now

Add `src/images/portraits.ts` exporting `heroPortrait` and `aboutPortrait`, both currently pointing at `guillermo-mora-mortes.jpg`. `Hero.astro` and `About.astro` import their own slot. This lets the user replace either image later without touching the other section. The existing `Portrait.astro` gains a `variant` prop (`hero` or `about`) and a `loading`/`fetchpriority` pass-through; both variants keep a 4:5 frame, with the hero crop centred higher for a head-and-shoulders read and the about crop keeping the current `center 35%`.

Alternative considered: importing the same image directly in both components. Rejected because it gives no obvious single place to swap one photograph later.

### 2. Hero becomes identity plus portrait

`Hero.astro` keeps the name, role, availability, location and intro in the left column and renders the hero portrait in the right column. Remove the `SystemCard` import, the `SignalWave` import and the "View selected work" `Button`. The remaining hero action is the CV download, promoted to the primary variant. The eyebrow keeps role and location but loses its `01` index. On mobile the portrait follows the identity block so the first viewport still leads with name and role.

Role copy becomes `Native Android Developer` / `Desarrollador Android nativo`. The intro is rewritten in both locales to describe what he does rather than starting with "I build native Android apps". Metadata descriptions are updated to the same positioning.

### 3. Project hierarchy uses an explicit tier field

Replace `ProjectContent.featured: boolean` with `tier: "primary" | "secondary"`. `Work.astro` filters primary projects into the existing large layout and secondary projects into the existing three-column grid. `work.secondaryLabel` supplies the group heading (`Mini games` / `Minijuegos`). Adding another important project later means setting `tier: "primary"`; the primary layout already handles a list and can stack multiple entries. Remove `work.featuredLabel`, `work.figureLabel`, `ProjectContent.type`, `ProjectContent.figure` and `ProjectContent.caption`.

`MediaFrame` loses its `figure` and `caption` props and its `<figcaption>`. The image remains inside a `<figure>` for semantics but has no visible caption.

### 4. Project actions become text actions, not pills

Technology tags stay pill-shaped. Project links move to a new `Button` variant `link`: no border or pill background, accent-coloured label, a trailing external-link icon and an underline that appears on hover/focus. This makes actions visually distinct from stack metadata while reusing the existing analytics attributes. The GitHub/Play labels and destinations do not change.

### 5. Section labels and decorative metadata are removed at the source

Delete `SectionLabel.astro` and its usages in `Work`, `Stack`, `Experience`, `About` and `Contact`; remove the `.section-label*` rules from `global.css`. Section headings become:

| Section | English | Spanish |
| --- | --- | --- |
| Projects | Selected projects | Proyectos seleccionados |
| Stack | Tools I reach for. | Herramientas que uso. |
| Experience | Work experience | Experiencia laboral |
| About | Android native, curious by default. | Android nativo, curioso por defecto. |
| Contact | Let's build something useful. | Construyamos algo útil. |

Remove `work.description`, `stack.description` and `experience.description` from the content model and components. Keep the `.section + .section` rule so sections stay separated by rules.

### 6. Navigation, footer and mobile dock collapse to the essentials

`content.navigation` becomes three items: projects, experience and contact. `work.id` changes to `projects`; a hidden `#work` anchor alias remains for old links. `stack` and `about` keep their section IDs but leave the navigation. The header keeps the language toggle. `MobileDock.astro` removes the numeric index span and the language toggle, and uses a three-column grid. `Footer.astro` removes the clock block, the "Built with Astro" credit and the language toggle, leaving brand/credits and back-to-top.

`initClocks()` and `initSignalWave()` are removed from `Layout.astro`; `clock.ts`, `signal.ts`, `SystemCard.astro` and `SignalWave.astro` are deleted. No other component depends on them.

### 7. Content model is trimmed in place

Remove unused fields rather than leaving them as dead data:

- `HeroContent`: `systemLabel`, `systemCaption`, `roleLabel`, `locationLabel`, `timeLabel`, `statusLabel`, `statusValue`, `coreLabel`, `nowBuildingLabel`, `nowBuildingProject`, `primaryCta`.
- `ExperienceEntry`: `note`.
- `footer`: `timeLabel`, `builtWith`, `languageLabel`.
- `ProjectContent`: `type`, `figure`, `caption`, `featured`.

### 8. Stack is deduplicated and AI tooling is explicit

`sharedCore` remains the single source for Android, Kotlin, Jetpack Compose, Ktor, Room and PostgreSQL. Secondary groups drop the `Android` group and remove core items from other groups:

- Backend & data: Exposed, Spring Boot, MySQL, SQL Server.
- Languages: Java, SQL, Bash, HTML/CSS.
- Tools: Linux, Terminal, Git/GitHub, Postman, Docker, Gradle, Testcontainers.
- AI-assisted workflow: Local Ollama, OpenCode, Qwen Coder, Claude Code, SDD, DeepSeek.

Remove `groupsLabel` ("Also worked with") and render the group grid directly under the core set.

### 9. Experience and education copy

Roles lose bracketed labels and read as internship roles:

- `Full-Stack Developer Intern` / `Desarrollador Full-Stack en prácticas`
- `Software Development & BI Intern` / `Desarrollo de Software y BI en prácticas`
- `Web Development & Technical Support Intern` / `Desarrollo Web y Soporte Técnico en prácticas`

The `note` field and its "One-month intensive internship" badge are removed. DAM grade becomes `8.94/10 · Highest honours (top of class)` in English and `8,94/10 · Matrícula de honor (mejor media de la promoción)` in Spanish, replacing "Distinction"/"Distinción".

## Risks / Trade-offs

- **Hero portrait becomes the LCP image** → render it eagerly with `fetchpriority="high"`, responsive AVIF/WebP widths and explicit aspect ratio; keep the About copy lazy.
- **Same file used in two slots** → Astro emits two responsive sets, which is acceptable for one image; the slot indirection makes the future replacement a one-line change per section.
- **Removing `featured` breaks any code that reads it** → audit `ProjectCard`, `Work`, `MediaFrame` and the content data together; TypeScript will flag leftovers.
- **Deleting clock/signal scripts leaves stale selectors or imports** → remove the imports from `Layout.astro` in the same change and search for `data-clock`, `data-signal-wave` and `initClocks`/`initSignalWave`.
- **Text-style project links may read as plain text** → keep an external-link icon and an accent underline on hover/focus, and preserve the 44px minimum target height.
- **About and Stack leave the navigation but remain on the page** → keep their section IDs and rules so direct links and the reading order still work.
- **Project tier migration may leave Tennis Umpire unstyled if both groups filter incorrectly** → test both locale pages and confirm exactly one primary card and three secondary cards.

## Migration Plan

1. Update the content model and both locale objects in one pass so TypeScript surfaces every consumer.
2. Update section components and shared UI, then remove the obsolete components/scripts.
3. Run `astro check` and build both locales; verify the hero portrait, project hierarchy, nav, footer and mobile dock.
4. Rollback is a normal revert; no data migration or external state is involved.
