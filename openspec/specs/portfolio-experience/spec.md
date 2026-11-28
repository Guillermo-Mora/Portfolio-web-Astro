# portfolio-experience Specification

## Purpose

Define the public portfolio experience: what visitors see, how they move through the work, and the accessibility, performance and measurement guarantees that make the presentation trustworthy.

## Requirements

### Requirement: Work-first page structure
The portfolio SHALL present its sections in the order hero, selected work, stack, experience, about and education, contact.

#### Scenario: First viewport
- **WHEN** a visitor loads either locale
- **THEN** the first viewport shows the name, Android role, availability, location and primary actions before any project detail

#### Scenario: Section order
- **WHEN** the page is read from top to bottom
- **THEN** selected work appears before stack, experience and about

### Requirement: Hero identity and availability
The hero SHALL state Guillermo Mora Mortes's name, Android developer role, Valencia location and immediate availability for junior roles and internships, and SHALL offer a primary action to view work and a secondary action to download the CV.

#### Scenario: Hero content
- **WHEN** a visitor loads the page
- **THEN** the hero shows the full name, "Android Developer", "Valencia, ES", immediate availability and both actions

#### Scenario: Availability is explicit
- **WHEN** a recruiter scans the first viewport
- **THEN** the availability text states that Guillermo is available immediately for junior roles and internships

### Requirement: Selected work contains exactly four projects
The selected work section SHALL show Tennis Umpire, Karate Sharp, TermTetris and Death Road Protocol, and SHALL NOT show LiberGuardia or Guimor Music.

#### Scenario: Project set
- **WHEN** the selected work section is rendered in either locale
- **THEN** exactly those four projects are listed

#### Scenario: Tennis Umpire is featured
- **WHEN** the selected work section is rendered
- **THEN** Tennis Umpire receives the featured treatment and is marked as in development

### Requirement: Each project exposes the same decision information
Each project card SHALL show a title, project type, one-line description, technology stack and every available action link without requiring hover.

#### Scenario: Card content
- **WHEN** a visitor views a project card on any device
- **THEN** the title, type, description, stack and links are visible or reachable without hover

#### Scenario: Project links
- **WHEN** a visitor activates a project link
- **THEN** the existing GitHub, Play or live URL opens in a new tab with safe external-link attributes

### Requirement: Experience and education match the confirmed record
The experience section SHALL list UPV (April-June 2026), Ahora Software (May 2025, one month) and Doctor Phone (April-June 2024); the education section SHALL list DAM (2024-2026, 8.94/10 with distinction), SMR (2022-2024, 8.92/10) and ESO (2017-2021, 8.2/10).

#### Scenario: Experience entries
- **WHEN** either locale is rendered
- **THEN** all three internships are present with their confirmed dates and the Ahora Software entry is identified as a one-month intensive internship

#### Scenario: Education entries
- **WHEN** either locale is rendered
- **THEN** all three education entries and their grades are present

### Requirement: Contact and CV actions are complete
The contact section SHALL offer email, GitHub, LinkedIn and a CV download; the CV SHALL match the active locale.

#### Scenario: Contact actions
- **WHEN** a visitor uses the contact section
- **THEN** the email, GitHub and LinkedIn destinations are available and external links open safely

#### Scenario: CV download
- **WHEN** a visitor activates the CV action
- **THEN** the English CV downloads on the English page and the Spanish CV downloads on the Spanish page

### Requirement: Navigation works on desktop and mobile
The site SHALL provide anchor navigation to work, stack, about and contact on desktop and a mobile navigation that remains reachable without permanently covering content.

#### Scenario: Desktop navigation
- **WHEN** a visitor uses the header navigation
- **THEN** each link moves to its section and the active section is indicated

#### Scenario: Mobile navigation
- **WHEN** a visitor uses the mobile navigation
- **THEN** all four destinations are reachable with touch targets of at least 44 by 44 CSS pixels and content is not permanently obscured

### Requirement: Motion respects user preferences and visibility
The site SHALL provide the Doppler waveform and entrance motion only when motion is allowed, and SHALL render complete static states when reduced motion is requested or the page is hidden.

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the waveform is static, parallax and scroll reveals are disabled, and all content is visible in its final state

#### Scenario: Hidden page
- **WHEN** the document is hidden or the waveform is offscreen
- **THEN** animation work pauses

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
The portrait presentation SHALL preserve its layout and treatment when the current image is replaced by a higher-resolution portrait or full-body photograph.

#### Scenario: Replacement
- **WHEN** the portrait file is replaced with a larger image
- **THEN** the layout, crop and treatment remain coherent without a redesign

### Requirement: The legacy terminal theme is not the global presentation
The site SHALL NOT present the former terminal animation or terminal-themed global layout; terminal styling MAY appear only inside the TermTetris and Death Road Protocol media frames.

#### Scenario: Hero
- **WHEN** the hero is rendered
- **THEN** it does not contain the former planning/coding/testing/deploying terminal animation

#### Scenario: Terminal projects
- **WHEN** TermTetris or Death Road Protocol is displayed
- **THEN** a terminal frame may be used as that project's media treatment
