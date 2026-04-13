## ADDED Requirements

### Requirement: About section displayed with two-column layout

The system SHALL display an "About Me" section with a two-column layout (photo on left, bio on right) on desktop devices.

#### Scenario: About section renders on page load
- **GIVEN** the user navigates to the website
- **WHEN** the page loads completely
- **THEN** an About section is rendered below the Hero section
- **AND** the section has an id attribute of "about" for navigation targeting

#### Scenario: Two-column layout on desktop
- **GIVEN** the user is viewing on a desktop screen (width ≥ 768px)
- **WHEN** the About section is rendered
- **THEN** the section displays with two columns side by side
- **AND** the photo appears on the left side
- **AND** the bio text appears on the right side
- **AND** there is appropriate spacing between columns (approximately 2-3rem)

#### Scenario: Single-column layout on mobile
- **GIVEN** the user is viewing on a mobile screen (width < 768px)
- **WHEN** the About section is rendered
- **THEN** the section displays with a single column layout
- **AND** the photo appears above the bio text
- **AND** the layout adapts without horizontal overflow

### Requirement: About photo displayed with lazy loading

The system SHALL display a personal photo on the left side of the About section with lazy loading enabled.

#### Scenario: Photo loads when in viewport
- **GIVEN** the About section exists on the page
- **WHEN** the user scrolls to the About section
- **THEN** the photo image begins loading
- **AND** a loading placeholder or background is visible during loading
- **AND** once loaded, the photo is displayed smoothly

#### Scenario: Photo has fixed aspect ratio
- **GIVEN** the photo image is loading or loaded
- **WHEN** the photo container is rendered
- **THEN** the container maintains a fixed aspect ratio (1:1 or 4:5)
- **AND** layout shift does not occur during image load

#### Scenario: Photo adapts to theme
- **GIVEN** the site supports light and dark themes
- **WHEN** the user switches between themes
- **THEN** any photo container borders or shadows adapt to the current theme
- **AND** the photo itself remains visible in both modes

### Requirement: About bio displays three paragraphs of text

The system SHALL display a personal biography consisting of exactly three paragraphs of text on the right side of the About section.

#### Scenario: Three paragraphs rendered
- **GIVEN** the About section is rendered
- **WHEN** the bio component is displayed
- **THEN** exactly three paragraphs of text are rendered
- **AND** each paragraph is separated by appropriate vertical spacing
- **AND** the text is left-aligned

#### Scenario: Text is readable with proper styling
- **GIVEN** the bio text is displayed
- **WHEN** the user views the text
- **THEN** the font size is legible (approximately 1rem or 16px)
- **AND** line height is comfortable for reading (approximately 1.6)
- **AND** text color provides sufficient contrast against the background

#### Scenario: Bio text adapts to theme
- **GIVEN** the site supports light and dark themes
- **WHEN** the user switches between themes
- **THEN** the bio text color adapts to the current theme
- **AND** the text remains readable in both light and dark modes

### Requirement: Brand tag "Hermes Agent" displayed below content

The system SHALL display a brand tag labeled "Hermes Agent" below the photo and bio content.

#### Scenario: Brand tag rendered below content
- **GIVEN** the About section is rendered with photo and bio
- **WHEN** the content area is fully displayed
- **THEN** a brand tag component is rendered below both the photo and bio
- **AND** the tag displays the text "Hermes Agent"
- **AND** the tag is centered horizontally

#### Scenario: Brand tag has distinct visual style
- **GIVEN** the brand tag is displayed
- **WHEN** the user views the tag
- **THEN** the tag has a distinct background color or border
- **AND** the tag text contrasts with the background
- **AND** the tag appears as a visual badge or label

#### Scenario: Brand tag adapts to theme
- **GIVEN** the site supports light and dark themes
- **WHEN** the user switches between themes
- **THEN** the brand tag colors adapt to the current theme
- **AND** the tag remains visible and legible in both modes

### Requirement: About section uses lazy loading for performance

The system SHALL lazy load the About section content to optimize initial page load performance.

#### Scenario: About section defers non-critical loading
- **GIVEN** the user lands on the homepage
- **WHEN** the initial page load completes
- **THEN** the About section HTML structure is rendered
- **AND** the photo image is marked for lazy loading
- **AND** the section does not block critical rendering path

#### Scenario: About section loads before user scrolls
- **GIVEN** the user is viewing the Hero section
- **WHEN** the user approaches the About section (within viewport margin)
- **THEN** the About section content loads automatically
- **AND** content is ready when the user arrives at the section

### Requirement: About section responsive to viewport changes

The system SHALL smoothly adapt the About section layout when the viewport size changes.

#### Scenario: Desktop to mobile transition
- **GIVEN** the user is viewing the site on desktop with two-column layout
- **WHEN** the user resizes the browser to mobile width (< 768px)
- **THEN** the layout transitions to single-column
- **AND** the photo moves above the bio text
- **AND** the transition is smooth (no jarring layout shift)

#### Scenario: Mobile to desktop transition
- **GIVEN** the user is viewing the site on mobile with single-column layout
- **WHEN** the user resizes the browser to desktop width (≥ 768px)
- **THEN** the layout transitions to two-column
- **AND** the photo moves to the left of the bio text
- **AND** the transition is smooth (no jarring layout shift)

#### Scenario: Orientation change on mobile
- **GIVEN** the user is viewing on a mobile device
- **WHEN** the user rotates the device (portrait ↔ landscape)
- **THEN** the layout adapts to the new orientation
- **AND** content remains readable without horizontal overflow
