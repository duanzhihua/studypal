## ADDED Requirements

### Requirement: Display personal branding information

The system SHALL display the user's personal branding information in the Hero section, including name, role, and tagline.

#### Scenario: Visitor views the Hero section

- **GIVEN** a user visits the website
- **WHEN** the page loads
- **THEN** the system displays "Atlas" as the name
- **AND** displays "大模型智能体全栈工程师" as the role
- **AND** displays "构建下一个时代的 AI 智能体" as the tagline
- **AND** all text is centered vertically and horizontally within the viewport

#### Scenario: Content remains visible on mobile devices

- **GIVEN** a user views the website on a mobile device (screen width ≤ 768px)
- **WHEN** the page loads
- **THEN** the name, role, and tagline are all visible without scrolling
- **AND** text size is appropriately scaled for mobile screens

### Requirement: Provide CTA button for projects

The system SHALL provide a call-to-action button that allows visitors to navigate to the projects section.

#### Scenario: User clicks CTA button

- **GIVEN** a user views the Hero section
- **WHEN** the user clicks the "查看我的项目" button
- **THEN** the system navigates to the projects page
- **AND** currently the link uses "#" as a placeholder

#### Scenario: CTA button has hover state

- **GIVEN** a user views the Hero section
- **WHEN** the user hovers over the CTA button
- **THEN** the button displays a visual change (color or opacity)
- **AND** the cursor changes to pointer

### Requirement: Full-screen Hero layout

The Hero section SHALL occupy the full viewport height.

#### Scenario: Hero section occupies full viewport

- **GIVEN** a user views the website on any device
- **WHEN** the page loads
- **THEN** the Hero section has a minimum height of 100vh (min-h-screen)
- **AND** all content is centered within the viewport

#### Scenario: Hero section responds to window resize

- **GIVEN** a user views the website
- **WHEN** the user resizes the browser window
- **THEN** the Hero section maintains full viewport height
- **AND** content remains centered

### Requirement: Content accessibility

The Hero section content SHALL be accessible to users with disabilities.

#### Scenario: Screen reader announces Hero content

- **GIVEN** a user using a screen reader visits the website
- **WHEN** the Hero section loads
- **THEN** the screen reader announces the name, role, and tagline in logical order
- **AND** the CTA button is announced as a link with its purpose

#### Scenario: Keyboard navigation to CTA button

- **GIVEN** a user navigates the website using keyboard
- **WHEN** the user tabs to the CTA button
- **THEN** the button receives visible focus indication
- **AND** pressing Enter activates the link

### Requirement: Content visibility on particle background

The Hero content SHALL remain clearly visible against the animated particle background.

#### Scenario: Text contrast is sufficient

- **GIVEN** a user views the Hero section in either light or dark mode
- **WHEN** the particle background animates
- **THEN** all text maintains sufficient contrast against the background (WCAG AA minimum)
- **AND** text remains readable regardless of particle position

#### Scenario: No visual interference from particles

- **GIVEN** a user views the Hero section
- **WHEN** particles animate across the screen
- **THEN** particles do not overlap text in a way that reduces readability
- **AND** text remains the focal point of the Hero section
