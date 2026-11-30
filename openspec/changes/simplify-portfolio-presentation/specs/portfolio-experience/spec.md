# Spec Delta

## MODIFIED Requirements

### Requirement: Hero identity and availability
The hero SHALL present a large portrait of Guillermo Mora Mortes alongside his full name, native Android developer identity, Valencia location and immediate availability for junior roles and internships, SHALL place the availability message within the introduction below the name, and SHALL offer a CV download action.

#### Scenario: Hero content
- **WHEN** a visitor loads the page
- **THEN** the hero shows a large portrait, the full name, the native Android developer identity, the Valencia location, immediate availability and a CV action

#### Scenario: Availability placement
- **WHEN** the first viewport is rendered
- **THEN** the availability message appears below the name within the introduction and never above the main heading

#### Scenario: No project feature
- **WHEN** the hero is rendered
- **THEN** it contains no project title, project screenshot, project link, palette selector or technology list

#### Scenario: Availability is explicit
- **WHEN** a recruiter scans the first viewport
- **THEN** the availability text states that Guillermo is available immediately for junior roles and internships

#### Scenario: No view-work action
- **WHEN** the hero is rendered
- **THEN** it does not contain a "View selected work" action

### Requirement: Each project exposes the same decision information
Each project SHALL show a title, one-line description and technology stack, plus every available action link without requiring hover, and SHALL NOT show a project number, type label, caption, featured label or palette control.

#### Scenario: Card content
- **WHEN** a visitor views a project card on any device
- **THEN** the title, description, stack and links are visible or reachable without hover

#### Scenario: Removed project metadata
- **WHEN** a project card is rendered
- **THEN** it shows no number, no type label, no caption and no featured label, and only Tennis Umpire shows the in-development badge

#### Scenario: No palette control
- **WHEN** a project card is rendered
- **THEN** it shows no palette swatch, palette button or palette label

#### Scenario: Project links are distinct from stack tags
- **WHEN** a visitor compares a project link with a technology tag
- **THEN** the link has a different visual treatment that identifies it as an action

#### Scenario: Project links
- **WHEN** a visitor activates a project link
- **THEN** the existing GitHub, Play or live URL opens in a new tab with safe external-link attributes

### Requirement: Project media is responsive and optimized
Every project image SHALL be served in a modern format at a size appropriate to its rendered slot, SHALL reserve its aspect ratio and SHALL be lazy-loaded when below the fold.

#### Scenario: Optimized delivery
- **WHEN** a project image is requested on a narrow or wide viewport
- **THEN** the browser receives an appropriately sized AVIF or WebP source and no layout shift occurs

#### Scenario: Media frames
- **WHEN** a project is displayed
- **THEN** the phone capture sits on a neutral stage without a coloured glow, the game art keeps its tinted frame, and each terminal capture fills its media area without a decorative frame or padding

#### Scenario: Terminal captures fill the media area
- **WHEN** TermTetris or Death Road Protocol is displayed
- **THEN** its image occupies the full media area without a surrounding frame, inset screen or padding

#### Scenario: No glow behind the phone capture
- **WHEN** Tennis Umpire is displayed
- **THEN** no coloured radial glow, gradient or tint is rendered behind the phone image

### Requirement: Section presentation carries no decorative numbering
Every page section SHALL use a plain heading without a numeric index, uppercase kicker line, project ordinal or small decorative label; contact email and external-link groups SHALL NOT show visible group labels, while the mini-games group heading remains.

#### Scenario: Section headings
- **WHEN** a visitor scrolls through either locale
- **THEN** no section shows an index such as 01, 03 or 05 and no section shows a small uppercase kicker above its heading

#### Scenario: Project ordinals
- **WHEN** a project card is rendered
- **THEN** no ordinal such as 01, 02 or 03 appears in the card

#### Scenario: Contact group labels
- **WHEN** the contact section is rendered
- **THEN** the visible labels "Email" and "Elsewhere" and their localized equivalents are absent, while the email address and external destinations keep accessible names

#### Scenario: Mini-games heading
- **WHEN** the secondary project group is rendered
- **THEN** its localized heading remains and no project count is displayed

#### Scenario: Section separation
- **WHEN** adjacent sections meet
- **THEN** they remain separated by a horizontal rule without a numbered label

### Requirement: Page chrome contains no live clock or build credit
The site SHALL NOT display a Valencia live clock, a Doppler frequency legend, a footer wordmark or a "Built with Astro" credit in the hero, footer or mobile dock.

#### Scenario: Footer content
- **WHEN** a visitor reaches the footer
- **THEN** it shows the copyright and back-to-top action without a wordmark, clock, build credit or language control

#### Scenario: Hero content
- **WHEN** the hero is rendered
- **THEN** it shows no live time row or system status card

## ADDED Requirements

### Requirement: Header actions are limited to display preferences
The header SHALL provide palette, theme and language controls and SHALL NOT include a CV download action.

#### Scenario: Header controls
- **WHEN** a visitor inspects the header
- **THEN** the palette, theme and language controls are available and no CV download button is present

#### Scenario: CV remains available elsewhere
- **WHEN** a visitor needs the CV
- **THEN** the download remains available from the hero and contact sections

### Requirement: Header palette selector shows colours without project names
The header palette menu SHALL present each available colour as a swatch without visible project titles, while retaining an accessible name for every swatch.

#### Scenario: Visible palette options
- **WHEN** a visitor opens the header palette menu
- **THEN** it shows colour swatches without project names or other visible option text

#### Scenario: Accessible palette options
- **WHEN** a screen reader reads the palette options
- **THEN** each swatch has an accessible name that identifies the palette choice

### Requirement: About portrait has no location plate or inset border
The About portrait SHALL display the photograph without a location caption and without the thin inset border overlay.

#### Scenario: About portrait treatment
- **WHEN** the About section is rendered
- **THEN** the portrait shows no location text and no thin inset line over the image

#### Scenario: Portrait remains visible
- **WHEN** the About section is rendered
- **THEN** the portrait photograph remains visible at its intended size
