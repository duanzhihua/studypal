# Spec: Statistics

## Purpose

Learning statistics and analytics functionality for the StudyPal platform.

## Requirements

### Requirement: User can view learning statistics overview
The system SHALL display an overview of user's learning statistics.

#### Scenario: View statistics overview
- **WHEN** authenticated user navigates to "/statistics" route
- **THEN** system displays statistics overview page
- **AND** shows total study days, total hours studied, completed goals count
- **AND** displays today's study time

#### Scenario: Statistics cards load with mock data
- **WHEN** statistics page loads
- **THEN** system populates statistics cards with mock data
- **AND** all numeric values are displayed

#### Scenario: Empty statistics state
- **WHEN** user has no learning activity yet
- **THEN** system displays zero values with encouraging message to start learning

### Requirement: User can view weekly study trends
The system SHALL display a chart showing weekly study trends.

#### Scenario: Display weekly trend chart
- **WHEN** user views statistics page
- **THEN** system displays line chart showing study hours for past 7 days
- **AND** chart is labeled with day names on x-axis and hours on y-axis
- **AND** current day is highlighted

#### Scenario: Interactive chart tooltips
- **WHEN** user hovers over data points on trend chart
- **THEN** system displays tooltip with exact hours and date

#### Scenario: Chart with mock data
- **WHEN** trend chart loads
- **THEN** system renders chart using mock data showing realistic study patterns

### Requirement: User can view goal completion statistics
The system SHALL display statistics about goal completion.

#### Scenario: Display goal completion rate
- **WHEN** user views statistics page
- **THEN** system displays goal completion percentage
- **AND** shows circular progress chart or bar chart

#### Scenario: Display completed vs total goals
- **WHEN** goal statistics are displayed
- **THEN** system shows "X of Y goals completed today"

#### Scenario: Daily goal streak
- **WHEN** user views statistics
- **THEN** system displays current consecutive days streak
- **AND** shows streak indicator (fire icon or similar)

### Requirement: Statistics page is responsive
The system SHALL display statistics properly on all device sizes.

#### Scenario: Mobile layout
- **WHEN** user views statistics on mobile device
- **THEN** system stacks statistics cards vertically
- **AND** chart resizes to fit screen width

#### Scenario: Tablet and desktop layout
- **WHEN** user views statistics on larger screen
- **THEN** system displays statistics cards in grid layout
- **AND** chart uses available width appropriately

### Requirement: User can view learning category breakdown
The system SHALL display breakdown of study time by category.

#### Scenario: Display category breakdown
- **WHEN** user views statistics page
- **THEN** system shows pie chart or bar chart of time spent per category
- **AND** categories match those in courses and notes

#### Scenario: Category comparison
- **WHEN** category breakdown is displayed
- **THEN** system allows visual comparison of time allocation
- **AND** shows percentage for each category

### Requirement: Statistics refresh on page load
The system SHALL update statistics when page is loaded or refreshed.

#### Scenario: Refresh statistics
- **WHEN** user refreshes statistics page
- **THEN** system reloads mock data
- **AND** displays updated values
- **AND** shows loading state during refresh
