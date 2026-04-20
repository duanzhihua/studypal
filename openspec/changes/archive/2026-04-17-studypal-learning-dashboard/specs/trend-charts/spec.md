# Trend Charts Spec

## ADDED Requirements

### Requirement: Trend chart display
The system SHALL display a chart showing learning time trends over time.

#### Scenario: Chart renders
- **GIVEN** user views the dashboard
- **WHEN** the trend charts component renders
- **THEN** a section titled "学习趋势" (Learning Trends) SHALL be displayed
- **AND** a line chart SHALL be displayed
- **AND** the chart SHALL show learning hours on the Y-axis
- **AND** the chart SHALL show time periods on the X-axis

#### Scenario: Chart responsive sizing
- **GIVEN** user views the dashboard on different screen sizes
- **WHEN** the trend chart renders
- **THEN** the chart SHALL resize to fit the available space
- **AND** on mobile, the chart SHALL maintain a minimum height of 200px
- **AND** on desktop, the chart SHALL expand to fill the container width

### Requirement: Time period switching
The system SHALL allow users to switch between week and month views.

#### Scenario: View switching
- **GIVEN** user is viewing the dashboard
- **WHEN** user clicks the "周" (Week) or "月" (Month) toggle button
- **THEN** the chart SHALL update to show the selected time period
- **AND** the active button SHALL be highlighted
- **AND** the transition SHALL be animated (300ms)

### Requirement: Chart data points
The chart SHALL display specific data points with tooltips on hover.

#### Scenario: Data point interaction
- **GIVEN** user hovers over a data point on the chart
- **WHEN** the cursor is over the point
- **THEN** a tooltip SHALL appear showing the date and study hours
- **AND** the data point SHALL be highlighted
- **AND** a vertical guide line SHALL appear

#### Scenario: No data point available
- **GIVEN** user hovers over an area with no data point
- **WHEN** the cursor is over the empty area
- **THEN** no tooltip SHALL be displayed

### Requirement: Mock trend data
The system SHALL use mock data for trend charts.

#### Scenario: Mock data structure
- **GIVEN** the trend charts component loads
- **WHEN** mock data is provided
- **THEN** the data SHALL follow this structure:
  ```typescript
  {
    week: { day: string; hours: number }[],
    month: { day: string; hours: number }[]
  }
  ```

#### Scenario: Week mock data
- **GIVEN** the week view is selected
- **WHEN** the chart renders
- **THEN** mock data SHALL include 7 consecutive days with hours between 0-8
- **AND** at least one day SHALL have 0 hours to handle edge case

#### Scenario: Month mock data
- **GIVEN** the month view is selected
- **WHEN** the chart renders
- **THEN** mock data SHALL include 30 consecutive days with hours between 0-10
- **AND** the data SHALL show realistic variation with weekday vs weekend patterns

### Requirement: Chart styling
The chart SHALL have consistent styling that matches the dashboard theme.

#### Scenario: Line and area styling
- **GIVEN** the chart renders
- **WHEN** the line and area are drawn
- **THEN** the line SHALL use the primary brand color (indigo-600) and be 3px thick
- **AND** the area under the line SHALL have a gradient fill (30% to 0% opacity)
- **AND** in dark mode, colors SHALL adapt to the dark theme

### Requirement: Chart axes and labels
The chart SHALL have properly labeled axes.

#### Scenario: Axis labels display
- **GIVEN** the chart renders
- **WHEN** the axes are displayed
- **THEN** the Y-axis SHALL show hours in whole numbers
- **AND** the X-axis SHALL show day labels (day of week for week view, dates for month view)
- **AND** on mobile, every other label MAY be hidden to prevent crowding

### Requirement: Empty data state
The system SHALL handle cases where no trend data is available.

#### Scenario: No data available
- **GIVEN** the trend data is empty or null
- **WHEN** the chart component renders
- **THEN** a "暂无数据" (No data available) message SHALL be displayed
- **AND** no chart SHALL be rendered

#### Scenario: Partial data
- **GIVEN** some days have data and others don't
- **WHEN** the chart renders
- **THEN** days with data SHALL be plotted normally
- **AND** days without data SHALL show as 0 hours

### Requirement: Chart loading state
The system SHALL show a loading state while data is being fetched.

#### Scenario: Loading state display
- **GIVEN** user loads the dashboard or switches views
- **WHEN** data is being fetched
- **THEN** a skeleton loader SHALL be displayed (initial load) or a loading indicator SHALL appear in the corner (view switch)
- **AND** the chart SHALL update when data is ready

### Requirement: Chart accessibility
The chart SHALL be accessible to users with disabilities.

#### Scenario: Keyboard navigation
- **GIVEN** user navigates using keyboard
- **WHEN** user tabs to the chart
- **THEN** the chart SHALL receive focus
- **AND** arrow keys SHALL move between data points
- **AND** Enter/Space SHALL activate the selected point

#### Scenario: Screen reader support
- **GIVEN** user uses a screen reader
- **WHEN** the chart is focused
- **THEN** an aria-label SHALL describe the chart
- **AND** data points SHALL be readable as a table
