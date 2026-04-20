# Sidebar Navigation Spec

## ADDED Requirements

### Requirement: Navigation menu items
The sidebar SHALL display navigation menu items for different learning modules.

#### Scenario: Menu items display
- **GIVEN** the sidebar is rendered
- **WHEN** user views the sidebar
- **THEN** the following menu items SHALL be displayed:
  - 仪表盘 (Dashboard)
  - 课程 (Courses)
  - 笔记 (Notes)
  - 统计 (Statistics)
  - 设置 (Settings)

#### Scenario: Menu item icons
- **GIVEN** the sidebar menu items are displayed
- **WHEN** user views each menu item
- **THEN** each item SHALL have an appropriate icon from lucide-react
- **AND** the icon SHALL be visually aligned with the text label
- **AND** the icon SHALL reflect the current theme color

### Requirement: Active state indication
The sidebar SHALL indicate which menu item is currently active.

#### Scenario: Active item highlighting
- **GIVEN** user is viewing the dashboard module
- **WHEN** the sidebar renders
- **THEN** the "仪表盘" menu item SHALL be visually distinguished
- **AND** the active item SHALL have a different background color
- **AND** the active item SHALL have a left border indicator

#### Scenario: No active state on initial load
- **GIVEN** user first loads the dashboard
- **WHEN** no module has been selected
- **THEN** the "仪表盘" item SHALL be active by default
- **AND** the main content area SHALL display the dashboard view

### Requirement: Sidebar collapse functionality
The sidebar SHALL support collapse and expand states on desktop and tablet views.

#### Scenario: Collapse sidebar on desktop
- **GIVEN** user is viewing on a desktop screen (>1024px)
- **WHEN** user clicks the collapse button
- **THEN** the sidebar SHALL shrink to a collapsed width showing only icons
- **AND** the main content area SHALL expand to fill the space
- **AND** the collapse state SHALL be persisted to localStorage

#### Scenario: Expand collapsed sidebar
- **GIVEN** the sidebar is in collapsed state
- **WHEN** user clicks the expand button or hovers over the sidebar
- **THEN** the sidebar SHALL expand to show full labels
- **AND** the main content area SHALL adjust accordingly

#### Scenario: Collapse fails
- **GIVEN** the collapse action encounters an error
- **WHEN** the error occurs
- **THEN** the sidebar SHALL remain in its current state
- **AND** an error message SHALL not be displayed to the user
- **AND** the dashboard SHALL remain functional

### Requirement: Mobile drawer behavior
On mobile devices, the sidebar SHALL behave as an overlay drawer.

#### Scenario: Open drawer on mobile
- **GIVEN** user is viewing on a mobile screen (<768px)
- **WHEN** user taps the hamburger menu button
- **THEN** the sidebar drawer SHALL slide in from the left
- **AND** a semi-transparent overlay SHALL appear behind the drawer
- **AND** the main content SHALL be dimmed

#### Scenario: Close drawer on mobile
- **GIVEN** the mobile drawer is open
- **WHEN** user taps outside the drawer or presses the back button
- **THEN** the drawer SHALL slide out and close
- **AND** the overlay SHALL disappear
- **AND** focus SHALL return to the main content

### Requirement: Navigation item click handling
When a navigation item is clicked, the system SHALL update the active state and main content.

#### Scenario: Click navigation item
- **GIVEN** user clicks on a different menu item
- **WHEN** the click event fires
- **THEN** the clicked item SHALL become active
- **AND** the previously active item SHALL lose its active state
- **AND** the main content area SHALL update accordingly
- **AND** on mobile, the drawer SHALL close after selection

#### Scenario: Click currently active item
- **GIVEN** user clicks on the already active menu item
- **WHEN** the click event fires
- **THEN** no state change SHALL occur
- **AND** the content SHALL not re-render unnecessarily

### Requirement: Keyboard navigation
The sidebar SHALL support keyboard navigation for accessibility.

#### Scenario: Tab through menu items
- **GIVEN** user uses Tab key to navigate
- **WHEN** user presses Tab
- **THEN** focus SHALL move through menu items in logical order
- **AND** the currently focused item SHALL be visually indicated

#### Scenario: Enter key activates item
- **GIVEN** a menu item has keyboard focus
- **WHEN** user presses Enter or Space
- **THEN** the item SHALL be activated as if clicked
- **AND** the active state SHALL update

#### Scenario: Escape key closes mobile drawer
- **GIVEN** the mobile drawer is open
- **WHEN** user presses the Escape key
- **THEN** the drawer SHALL close
- **AND** focus SHALL return to the trigger button
