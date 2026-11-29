# portfolio-experience Specification

## Purpose

Define the public portfolio experience: what visitors see, how they move through the work, and the accessibility, performance and measurement guarantees that make the presentation trustworthy.

## Requirements

### Requirement: Work-first page structure
The portfolio SHALL present its sections in the order hero, projects, stack, experience, about and education, contact, and only projects, experience and contact SHALL be navigation destinations.

#### Scenario: First viewport
- **WHEN** a visitor loads either locale
- **THEN** the first viewport shows the portrait, name, native Android role, availability and location before any project detail

#### Scenario: Section order
- **WHEN** the page is read from top to bottom
- **THEN** projects appear before stack, experience and about

#### Scenario: Navigation destinations
- **WHEN** a visitor uses the desktop or mobile navigation
- **THEN** the available destinations are projects, experience and contact, and about and stack are not linked

### Requirement: Hero identity and availability
The hero SHALL lead with a portrait of Guillermo Mora Mortes and state his name, native Android developer role, Valencia location and immediate availability for junior roles and internships, and SHALL offer a CV download as its action.

#### Scenario: Hero content
- **WHEN** a visitor loads the page
- **THEN** the hero shows the portrait, full name, native Android developer role, "Valencia, ES", immediate availability and a CV action

#### Scenario: Availability is explicit
- **WHEN** a recruiter scans the first viewport
- **THEN** the availability text states that Guillermo is available immediately for junior roles and internships

#### Scenario: No view-work action
- **WHEN** the hero is rendered
- **THEN** it does not contain a "View selected work" action

### Requirement: Selected work contains exactly four projects
The selected work section SHALL show Tennis Umpire, Karate Sharp, TermTetris and Death Road Protocol in two explicit weight groups, and SHALL NOT show LiberGuardia or Guimor Music.

#### Scenario: Project set
- **WHEN** the selected work section is rendered in either locale
- **THEN** exactly those four projects are listed

#### Scenario: Primary and secondary groups
- **WHEN** the selected work section is rendered
- **THEN** Tennis Umpire is shown large as the primary project and the three mini games are shown together as a secondary group with less visual weight

#### Scenario: Tennis Umpire is featured
- **WHEN** the selected work section is rendered
- **THEN** Tennis Umpire receives the primary treatment and is marked as in development, and no project is marked with a featured label

### Requirement: Each project exposes the same decision information
Each project SHALL show a title, one-line description, technology stack and every available action link without requiring hover, and SHALL NOT show a project number, type label, caption or featured label.

#### Scenario: Card content
- **WHEN** a visitor views a project card on any device
- **THEN** the title, description, stack and links are visible or reachable without hover

#### Scenario: Removed project metadata
- **WHEN** a project card is rendered
- **THEN** it shows no number, no type label, no caption and no featured label, and only Tennis Umpire shows the in-development badge

#### Scenario: Project links are distinct from stack tags
- **WHEN** a visitor compares a project link with a technology tag
- **THEN** the link has a different visual treatment that identifies it as an action

#### Scenario: Project links
- **WHEN** a visitor activates a project link
- **THEN** the existing GitHub, Play or live URL opens in a new tab with safe external-link attributes

### Requirement: Experience and education match the confirmed record
The experience section SHALL list UPV (April-June 2026), Ahora Software (May 2025) and Doctor Phone (April-June 2024) as internships without bracketed labels or a one-month note; the education section SHALL list DAM (2024-2026, 8.94/10 with a matrícula de honor), SMR (2022-2024, 8.92/10) and ESO (2017-2021, 8.2/10).

#### Scenario: Experience entries
- **WHEN** either locale is rendered
- **THEN** all three internships are present with their confirmed dates, their role names read naturally without square brackets and no entry carries an extra internship note

#### Scenario: Education entries
- **WHEN** either locale is rendered
- **THEN** all three education entries and their grades are present

#### Scenario: DAM honours
- **WHEN** the DAM entry is rendered in either locale
- **THEN** its grade is labelled as a matrícula de honor or equivalent highest honours without using the word "distinction"

### Requirement: Contact and CV actions are complete
The contact section SHALL offer email, GitHub, LinkedIn and a CV download; the CV SHALL match the active locale.

#### Scenario: Contact actions
- **WHEN** a visitor uses the contact section
- **THEN** the email, GitHub and LinkedIn destinations are available and external links open safely

#### Scenario: CV download
- **WHEN** a visitor activates the CV action
- **THEN** the English CV downloads on the English page and the Spanish CV downloads on the Spanish page

### Requirement: Navigation works on desktop and mobile
The site SHALL provide anchor navigation to projects, experience and contact on desktop and a mobile navigation that remains reachable without permanently covering content, and the mobile navigation SHALL NOT display numeric indices.

#### Scenario: Desktop navigation
- **WHEN** a visitor uses the header navigation
- **THEN** each of the three links moves to its section and the active section is indicated

#### Scenario: Mobile navigation
- **WHEN** a visitor uses the mobile navigation
- **THEN** all three destinations are reachable with touch targets of at least 44 by 44 CSS pixels, content is not permanently obscured and no item shows a number

### Requirement: Motion respects user preferences and visibility
The site SHALL provide entrance motion only when motion is allowed, and SHALL render complete static states when reduced motion is requested or the page is hidden; it SHALL NOT render a Doppler waveform band.

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** parallax and scroll reveals are disabled and all content is visible in its final state

#### Scenario: Hidden page
- **WHEN** the document is hidden
- **THEN** animation work pauses

#### Scenario: No waveform
- **WHEN** the hero is rendered
- **THEN** no moving Doppler waveform or its frequency legend is present

### Requirement: The portfolio is keyboard and screen-reader accessible
The site SHALL expose one main heading, semantic landmarks, a logical heading order, a skip link, visible focus, descriptive alternative text and text contrast that meets WCAG AA.

#### Scenario: Keyboard navigation
- **WHEN** a visitor navigates with the keyboard
- **THEN** every interactive control receives visible focus and can be operated without a pointer

#### Scenario: Screen reader structure
- **WHEN** a screen reader reads the page
- **THEN** it encounters one h1, one main landmark, section headings in order and descriptive image alternatives

### Requirement: Project media is responsive and optimized
Every project image SHALL be served in a modern format at a size appropriate to its rendered slot, SHALL reserve its aspect ratio and SHALL be lazy-loaded when below the fold.

#### Scenario: Optimized delivery
- **WHEN** a project image is requested on a narrow or wide viewport
- **THEN** the browser receives an appropriately sized AVIF or WebP source and no layout shift occurs

#### Scenario: Media frames
- **WHEN** a project is displayed
- **THEN** its media uses the frame appropriate to its type: phone stage, game frame or terminal frame

### Requirement: Key actions are measured without personal data
The site SHALL send analytics events for CV downloads, email copies and outbound project or contact link activations, and SHALL NOT send personal data in event parameters.

#### Scenario: CV event
- **WHEN** a visitor downloads the CV
- **THEN** a download event is sent with the locale and no personal data

#### Scenario: Outbound event
- **WHEN** a visitor activates a project or contact link
- **THEN** an outbound event identifies the destination category and no personal data

### Requirement: The portrait slot accepts a higher-resolution replacement
The portrait presentation SHALL provide independent hero and about slots that preserve their layout and treatment when either image is replaced by a higher-resolution portrait or full-body photograph.

#### Scenario: Replacement
- **WHEN** either portrait file is replaced with a larger image
- **THEN** that slot's layout, crop and treatment remain coherent without a redesign

#### Scenario: Same image in both slots
- **WHEN** the site is built before dedicated photographs are supplied
- **THEN** the hero and about slots may use the same portrait image with crops suited to each slot

### Requirement: The legacy terminal theme is not the global presentation
The site SHALL NOT present the former terminal animation or terminal-themed global layout; terminal styling MAY appear only inside the TermTetris and Death Road Protocol media frames.

#### Scenario: Hero
- **WHEN** the hero is rendered
- **THEN** it does not contain the former planning/coding/testing/deploying terminal animation

#### Scenario: Terminal projects
- **WHEN** TermTetris or Death Road Protocol is displayed
- **THEN** a terminal frame may be used as that project's media treatment

### Requirement: Section presentation carries no decorative numbering
Every page section SHALL use a plain heading without a numeric index, uppercase kicker line or rule with a small title.

#### Scenario: Section headings
- **WHEN** a visitor scrolls through either locale
- **THEN** no section shows an index such as 01, 03 or 05 and no section shows a small uppercase kicker above its heading

#### Scenario: Section separation
- **WHEN** adjacent sections meet
- **THEN** they remain separated by a horizontal rule without a numbered label

### Requirement: Page chrome contains no live clock or build credit
The site SHALL NOT display a Valencia live clock, a Doppler frequency legend or a "Built with Astro" credit in the hero, footer or mobile dock.

#### Scenario: Footer content
- **WHEN** a visitor reaches the footer
- **THEN** it shows the copyright and back-to-top action without a clock, a build credit or a language control

#### Scenario: Hero content
- **WHEN** the hero is rendered
- **THEN** it shows no live time row or system status card

### Requirement: Stack groups avoid duplication and name AI tooling
The stack section SHALL present a core set and secondary groups without repeating core Android items in the secondary groups, and the AI-assisted workflow group SHALL include local Ollama, OpenCode, Qwen Coder and Claude Code.

#### Scenario: No duplicated Android entries
- **WHEN** the stack section is rendered
- **THEN** Android, Kotlin, Jetpack Compose, Ktor, Room and PostgreSQL appear in the core set and are not repeated in the secondary groups

#### Scenario: AI-assisted workflow
- **WHEN** the stack section is rendered in either locale
- **THEN** the AI-assisted workflow group lists local Ollama, OpenCode, Qwen Coder and Claude Code

#### Scenario: No "Also worked with" heading
- **WHEN** the secondary stack groups are rendered
- **THEN** they are not introduced by an "Also worked with" heading

### Requirement: Section headings and copy are explicit
The work, stack and experience sections SHALL use descriptive headings and SHALL NOT show filler subtitle sentences, and the experience heading SHALL identify the section as work experience.

#### Scenario: Work and stack headings
- **WHEN** either locale is rendered
- **THEN** the projects and stack sections show their headings without the previous descriptive subtitles

#### Scenario: Experience heading
- **WHEN** a visitor reaches the experience section
- **THEN** its heading reads as work experience rather than "Where I have worked"
