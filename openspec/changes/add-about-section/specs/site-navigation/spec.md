## MODIFIED Requirements

### Requirement: Navigation links displayed on right side

The system SHALL display navigation links (首页/Home, 项目/Projects, 关于/About, 联系我/Contact) on the right side of the navigation bar.

#### Scenario: Four navigation links displayed
- **GIVEN** the navigation bar is rendered
- **WHEN** the user views the navigation bar
- **THEN** four navigation links are displayed on the right side
- **AND** the links are labeled: 首页, 项目, 关于, 联系我
- **AND** the links are right-aligned
- **AND** the links are evenly spaced

#### Scenario: Navigation links are interactive
- **GIVEN** the navigation bar is rendered with links
- **WHEN** the user hovers over any navigation link
- **THEN** the link displays a visual hover state
- **AND** the cursor changes to indicate clickability

#### Scenario: Links adapt to theme
- **GIVEN** the site supports light and dark themes
- **WHEN** the user switches between themes
- **THEN** all navigation link colors adapt to the current theme
- **AND** all links remain visible in both light and dark modes

### Requirement: Smooth scrolling to sections

The system SHALL scroll smoothly to the corresponding section when a navigation link is clicked.

#### Scenario: Clicking Home link scrolls to home section
- **GIVEN** the user is on any page section
- **WHEN** the user clicks the "首页" (Home) navigation link
- **THEN** the page smoothly scrolls to the Home section
- **AND** scrolling animation duration is approximately 500ms
- **AND** the Home section becomes visible in the viewport

#### Scenario: Clicking Projects link scrolls to projects section
- **GIVEN** the user is on any page section
- **WHEN** the user clicks the "项目" (Projects) navigation link
- **THEN** the page smoothly scrolls to the Projects section
- **AND** scrolling animation duration is approximately 500ms
- **AND** the Projects section becomes visible in the viewport

#### Scenario: Clicking About link scrolls to about section
- **GIVEN** the user is on any page section
- **WHEN** the user clicks the "关于" (About) navigation link
- **THEN** the page smoothly scrolls to the About section
- **AND** scrolling animation duration is approximately 500ms
- **AND** the About section becomes visible in the viewport

#### Scenario: Clicking Contact link scrolls to contact section
- **GIVEN** the user is on any page section
- **WHEN** the user clicks the "联系我" (Contact) navigation link
- **THEN** the page smoothly scrolls to the Contact section
- **AND** scrolling animation duration is approximately 500ms
- **AND** the Contact section becomes visible in the viewport

#### Scenario: Smooth scroll degradation
- **GIVEN** the user's browser does not support smooth scrolling
- **WHEN** the user clicks any navigation link
- **THEN** the page still scrolls to the target section
- **AND** the scroll occurs instantly (no animation)

#### Scenario: Interrupting smooth scroll
- **GIVEN** a smooth scroll animation is in progress
- **WHEN** the user clicks another navigation link during animation
- **THEN** the current scroll animation stops
- **AND** a new smooth scroll animation begins to the new target section

### Requirement: Active section highlighting

The system SHALL highlight the navigation link corresponding to the currently visible section in the viewport.

#### Scenario: Home link highlighted when home section visible
- **GIVEN** the user is scrolling through the page
- **WHEN** the Home section is the primary visible section in viewport
- **THEN** the "首页" (Home) navigation link displays an active state
- **AND** other navigation links do not display active state

#### Scenario: Projects link highlighted when projects section visible
- **GIVEN** the user is scrolling through the page
- **WHEN** the Projects section is the primary visible section in viewport
- **THEN** the "项目" (Projects) navigation link displays an active state
- **AND** other navigation links do not display active state

#### Scenario: About link highlighted when about section visible
- **GIVEN** the user is scrolling through the page
- **WHEN** the About section is the primary visible section in viewport
- **THEN** the "关于" (About) navigation link displays an active state
- **AND** other navigation links do not display active state

#### Scenario: Contact link highlighted when contact section visible
- **GIVEN** the user is scrolling through the page
- **WHEN** the Contact section is the primary visible section in viewport
- **THEN** the "联系我" (Contact) navigation link displays an active state
- **AND** other navigation links do not display active state

#### Scenario: Active state smooth transition
- **GIVEN** the user is scrolling between sections
- **WHEN** the visible section changes from one to another
- **THEN** the active state transitions smoothly between navigation links
- **AND** there is no jarring or sudden change in active link appearance

### Requirement: Section identifiers for navigation

The system SHALL use section identifiers (HTML IDs) to enable navigation link targeting.

#### Scenario: Home section has home identifier
- **GIVEN** the Home section exists in the page
- **WHEN** the navigation component is rendered
- **THEN** the Home section has an id attribute of "home"
- **AND** the Home navigation link targets "#home"

#### Scenario: Projects section has projects identifier
- **GIVEN** the Projects section exists in the page
- **WHEN** the navigation component is rendered
- **THEN** the Projects section has an id attribute of "projects"
- **AND** the Projects navigation link targets "#projects"

#### Scenario: About section has about identifier
- **GIVEN** the About section exists in the page
- **WHEN** the navigation component is rendered
- **THEN** the About section has an id attribute of "about"
- **AND** the About navigation link targets "#about"

#### Scenario: Contact section has contact identifier
- **GIVEN** the Contact section exists in the page
- **WHEN** the navigation component is rendered
- **THEN** the Contact section has an id attribute of "contact"
- **AND** the Contact navigation link targets "#contact"
