# hero-display Specification (Delta)

## MODIFIED Requirements

### Requirement: Provide CTA button for projects

The system SHALL provide a call-to-action button that allows visitors to navigate to the projects section.

#### Scenario: User clicks CTA button

- **GIVEN** a user views the Hero section
- **WHEN** the user clicks the "查看我的项目" button
- **THEN** the system smoothly scrolls to the projects section on the same page
- **AND** the browser URL is updated to include the `#projects` anchor
- **AND** the projects section is brought into view

#### Scenario: CTA button links to projects anchor

- **GIVEN** a user views the Hero section
- **WHEN** the CTA button is rendered
- **THEN** the button's href attribute is set to `#projects`
- **AND** clicking the button navigates to the element with id="projects"

#### Scenario: Smooth scroll behavior is applied

- **GIVEN** a user clicks the CTA button
- **WHEN** the navigation occurs
- **THEN** the scroll animation is smooth
- **AND** the duration of the scroll is approximately 300-500ms
- **AND** no jarring jumps occur during navigation

#### Scenario: CTA button has hover state

- **GIVEN** a user views the Hero section
- **WHEN** the user hovers over the CTA button
- **THEN** the button displays a visual change (color or opacity)
- **AND** the cursor changes to pointer

#### Scenario: Direct URL access with anchor works

- **GIVEN** a user accesses the website with URL ending in `#projects`
- **WHEN** the page loads
- **THEN** the page scrolls directly to the projects section
- **AND** the projects section is visible in the viewport
