# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers screening for junior native-Android roles and internships in Spain, usually scanning on a laptop in under a minute, sometimes on a phone. Secondary: developers and potential collaborators who follow the GitHub and project links.

## Product Purpose

A single-page personal portfolio for Guillermo Mora Mortes, a native Android developer in Valencia who is available for junior roles and internships now. Success means a recruiter quickly understands what he builds, trusts the evidence, and contacts him or downloads the CV.

## Positioning

Native Android depth demonstrated through real artifacts: Kotlin, Jetpack Compose and Room in a working app, plus self-taught range in Unity/C#, Java/Lanterna and pure-Bash games. Trilingual (Spanish, Catalan, English C1), strong academic record, and a hands-on Linux/self-hosting practice. The portfolio is not a generic front-end showcase; it is proof that he ships Android software end to end.

## Operating Context

Visitors arrive from a CV, LinkedIn, GitHub or a shared link. They skim the first screen for role, location and availability, then scan project proof, stack, experience and education before downloading an EN or ES CV or copying the email. The site is bilingual (English at `/`, Spanish at `/es/`), respects reduced motion, and is used on both desktop and mobile.

## Capabilities and Constraints

- Single page with Hero, Projects, Stack, Experience, About and Contact sections.
- Bilingual copy stored in `src/data/portfolio.ts`, routed through `/` and `/es/`.
- Project links to GitHub and a playable Unity build; CV downloads in English and Spanish; email copy control.
- Astro with plain CSS and local font files. No component framework, no CMS.
- The copy was intentionally trimmed: no role line, no section descriptions and no portrait caption. Do not restore cut prose without the owner's approval.
- No testimonials, client logos, metrics or press exist. Do not invent commercial claims.
- Analytics is Google Analytics; language detection and stored preference already exist and must keep working.

## Brand Commitments

- The name and wordmark are "Guillermo Mora Mortes" / "GM.".
- The owner selected "Material You, alive": Material 3 Expressive as the visual world, with a Monet-style palette derived from his portrait and project art, expressive shapes and springy motion, light-first.
- The live theme engine is the chosen signature interaction: focusing or selecting a project re-skins the page from that project's color seed.

## Evidence on Hand

- Portrait photograph: `src/images/guillermo-mora-mortes.jpg`.
- Project art: Tennis Umpire phone UI (`src/images/TennisUmpire_Project.webp`), Karate Sharp key art, TermTetris terminal capture, Death Road Protocol terminal capture.
- CV PDFs: `public/cv/CV_GuillermoMoraMortes_en.pdf` and `_es.pdf`.
- Real experience entries: UPV full-stack internship (Apr–Jun 2026), Ahora Software software/BI internship (May 2025), Doctor Phone web/support internship (Apr–Jun 2024).
- Education: DAM at IES Serpis 2024–2026 (8.94/10, Distinction), SMR 2022–2024 (8.92/10), ESO 2017–2021.
- Links: GitHub `Guillermo-Mora`, LinkedIn, email `guillermomora@tutamail.com`.

## Product Principles

1. Recruiter-first: role, availability and proof must be legible before decoration.
2. Show the work: real screenshots and real project outcomes outrank claims.
3. Android is the identity, not a skin: Material behavior should be functional, not wallpaper.
4. Personal but professional: range and curiosity support credibility.
5. Every flourish earns its place: delightful, never slower or harder to use.

## Accessibility & Inclusion

WCAG 2.2 AA on both locales. Keyboard access to every control, visible focus, reduced-motion fallbacks, sufficient contrast in every theme the palette can generate, and no meaning carried by color alone.
