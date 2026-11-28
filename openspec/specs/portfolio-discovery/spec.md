# portfolio-discovery Specification

## Purpose

Make the portfolio discoverable and shareable with accurate, locale-aware metadata, structured data and crawlable routes.

## Requirements

### Requirement: Locale-specific search metadata
Each locale SHALL provide a unique title and description that include Guillermo's name, Android developer role, Valencia and availability.

#### Scenario: English metadata
- **WHEN** the English page is inspected
- **THEN** its title and description name Guillermo, Android developer, Valencia and immediate availability

#### Scenario: Spanish metadata
- **WHEN** the Spanish page is inspected
- **THEN** its title and description are written in Spanish and include the same facts

### Requirement: Canonical and alternate language links
Each locale SHALL declare an absolute canonical URL on `https://guillermo-mora.github.io` and `hreflang` alternates for English, Spanish and x-default.

#### Scenario: English canonical
- **WHEN** the English page is inspected
- **THEN** its canonical URL is `https://guillermo-mora.github.io/`

#### Scenario: Spanish canonical
- **WHEN** the Spanish page is inspected
- **THEN** its canonical URL is `https://guillermo-mora.github.io/es/`

#### Scenario: Alternates
- **WHEN** either page is inspected
- **THEN** it declares English, Spanish and x-default alternates

### Requirement: Social sharing metadata
Each locale SHALL provide Open Graph and Twitter card metadata with title, description, URL, locale and a 1200 by 630 image.

#### Scenario: Shared English page
- **WHEN** the English URL is shared on a social platform
- **THEN** the preview shows the English title, description and image

#### Scenario: Shared Spanish page
- **WHEN** the Spanish URL is shared on a social platform
- **THEN** the preview shows the Spanish title, description and image

#### Scenario: Image dimensions
- **WHEN** the sharing image is requested
- **THEN** it is a 1200 by 630 asset

### Requirement: Structured data describes the person
The site SHALL include JSON-LD Person data with name, job title, address, URL, GitHub and LinkedIn profiles, and known languages.

#### Scenario: Person data
- **WHEN** the structured data is parsed
- **THEN** it identifies Guillermo Mora Mortes as an Android developer in Valencia with GitHub, LinkedIn and ES/CA/EN languages

### Requirement: Sitemap and robots support crawling
The build SHALL produce a sitemap containing both locale URLs and a robots file that allows indexing and references the sitemap.

#### Scenario: Sitemap
- **WHEN** the sitemap is requested
- **THEN** it contains both the English and Spanish URLs

#### Scenario: Robots
- **WHEN** the robots file is requested
- **THEN** it allows indexing and references the sitemap

### Requirement: A proper favicon is provided
The site SHALL provide an SVG favicon with a fallback and reference it from both locales.

#### Scenario: Favicon request
- **WHEN** a browser requests the favicon
- **THEN** it receives an SVG icon and a fallback format

#### Scenario: Browser tab
- **WHEN** either locale is open
- **THEN** the tab shows the portfolio icon rather than the portrait image
