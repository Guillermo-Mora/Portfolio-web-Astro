# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
