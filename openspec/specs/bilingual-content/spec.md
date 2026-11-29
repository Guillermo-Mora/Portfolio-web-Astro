# bilingual-content Specification

## Purpose

Keep the English and Spanish portfolio complete, equivalent and under the visitor's control, so language never hides information or traps a visitor in the wrong version.

## Requirements

### Requirement: Both locales expose the same content
The English and Spanish versions SHALL expose the same sections, projects, experience entries, education entries, stack groups, contact destinations and CV availability.

#### Scenario: Content comparison
- **WHEN** the English and Spanish pages are compared
- **THEN** every section, project, experience entry, education entry, stack group and contact destination appears in both

#### Scenario: UPV is present in both
- **WHEN** the experience section is rendered in either locale
- **THEN** the UPV internship is present with the same dates and scope

### Requirement: Locale routes and document language
The site SHALL serve English at `/` and Spanish at `/es/`, and each page SHALL declare its own `<html lang>` value.

#### Scenario: English route
- **WHEN** a visitor loads `/`
- **THEN** the document language is English

#### Scenario: Spanish route
- **WHEN** a visitor loads `/es/`
- **THEN** the document language is Spanish

### Requirement: Language control is available and keyboard operable
The site SHALL provide exactly one visible EN/ES control, in the header, that is available on desktop and mobile, switches to the other locale and preserves the current section anchor when one exists.

#### Scenario: Switch from a section
- **WHEN** a visitor activates the language control while viewing the projects section
- **THEN** the other locale opens at the equivalent projects section

#### Scenario: Keyboard operation
- **WHEN** a visitor reaches the language control with the keyboard
- **THEN** it has visible focus and can be activated without a pointer

#### Scenario: No duplicate language controls
- **WHEN** a visitor reaches the footer or the mobile dock
- **THEN** neither contains a language control

### Requirement: Explicit language choice is stored and honored
The site SHALL store the visitor's explicit language choice and SHALL honor it on later visits.

#### Scenario: Persisted choice
- **WHEN** a visitor chooses Spanish and later reloads the site
- **THEN** the Spanish version is shown

#### Scenario: Reverse choice
- **WHEN** a visitor chooses English and later reloads the site
- **THEN** the English version is shown

### Requirement: First-visit detection
When no language preference is stored, the site SHALL choose Spanish for Spanish-preferring browsers and English otherwise.

#### Scenario: Spanish browser first visit
- **WHEN** a Spanish-preferring browser visits without a stored preference
- **THEN** the Spanish version is shown

#### Scenario: Other browser first visit
- **WHEN** a non-Spanish-preferring browser visits without a stored preference
- **THEN** the English version is shown

### Requirement: Explicit choice prevents automatic redirection
The site SHALL NOT redirect a visitor away from the locale they explicitly selected.

#### Scenario: Spanish browser with English preference
- **WHEN** a visitor with a stored English preference loads the English page from a Spanish-preferring browser
- **THEN** the visitor remains on the English page

#### Scenario: English browser with Spanish preference
- **WHEN** a visitor with a stored Spanish preference loads the Spanish page from an English-preferring browser
- **THEN** the visitor remains on the Spanish page

### Requirement: Interface copy is fully localized
Navigation labels, buttons, status text, project metadata, CV labels and accessibility text SHALL be available in both languages.

#### Scenario: Language switch
- **WHEN** a visitor switches locale
- **THEN** all visible interface copy changes to the selected language

#### Scenario: No mixed-language page
- **WHEN** either locale is rendered
- **THEN** no interface label remains in the other language

### Requirement: Native Android positioning is equivalent in both locales
The English and Spanish hero copy SHALL describe Guillermo as a native Android developer and SHALL NOT use the phrasing that he "builds native Android apps" as his introduction.

#### Scenario: English positioning
- **WHEN** the English page is rendered
- **THEN** the hero identifies Guillermo as a native Android developer

#### Scenario: Spanish positioning
- **WHEN** the Spanish page is rendered
- **THEN** the hero identifies Guillermo as a native Android developer in Spanish

#### Scenario: No awkward intro phrasing
- **WHEN** either hero is rendered
- **THEN** the introduction does not read "I build native Android apps" or its Spanish equivalent

### Requirement: Localized section labels follow the new structure
Navigation, section headings and the mini-games group SHALL be localized in both locales and SHALL use the same three navigation destinations.

#### Scenario: Navigation labels
- **WHEN** either locale is rendered
- **THEN** the navigation shows projects, experience and contact in that locale's language

#### Scenario: Mini-games group label
- **WHEN** the secondary project group is rendered
- **THEN** its label is localized in both locales
