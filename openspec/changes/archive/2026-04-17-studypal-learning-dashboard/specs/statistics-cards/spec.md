# Statistics Cards Spec

## ADDED Requirements

### Requirement: Statistics cards display
The system SHALL display four statistics cards in a horizontal row at the top of the main content area.

#### Scenario: Four cards render
- **GIVEN** user views the dashboard
- **WHEN** the statistics cards component renders
- **THEN** four cards SHALL be displayed in a grid layout
- **AND** each card SHALL represent a different learning metric
- **AND** the cards SHALL be evenly spaced

#### Scenario: Cards responsive layout
- **GIVEN** user views the dashboard on a mobile screen
- **WHEN** the statistics cards render
- **THEN** the cards SHALL stack vertically in a single column
- **AND** on tablet, cards SHALL display in a 2x2 grid
- **AND** on desktop, cards SHALL display in a single row

### Requirement: Statistics metrics
Each statistics card SHALL display a specific learning metric with a label and value.

#### Scenario: Today's Tasks card
- **GIVEN** the statistics cards are displayed
- **WHEN** user views the first card
- **THEN** the card SHALL display "今日任务" (Today's Tasks) as the label
- **AND** the card SHALL show the number of tasks due today
- **AND** the value SHALL be retrieved from mock data

#### Scenario: Week's Tasks card
- **GIVEN** the statistics cards are displayed
- **WHEN** user views the second card
- **THEN** the card SHALL display "本周任务" (Week's Tasks) as the label
- **AND** the card SHALL show the number of tasks due this week
- **AND** the value SHALL be retrieved from mock data

#### Scenario: Completed Goals card
- **GIVEN** the statistics cards are displayed
- **WHEN** user views the third card
- **THEN** the card SHALL display "已完成" (Completed Goals) as the label
- **AND** the card SHALL show the number of completed goals
- **AND** the value SHALL be calculated from daily goals data

#### Scenario: Total Study Hours card
- **GIVEN** the statistics cards are displayed
- **WHEN** user views the fourth card
- **THEN** the card SHALL display "总时长" (Total Hours) as the label
- **AND** the card SHALL show the total study hours accumulated
- **AND** the value SHALL be retrieved from mock trend data

### Requirement: Card visual design
Each statistics card SHALL have a consistent visual design with icon, label, value, and trend indicator.

#### Scenario: Card components
- **GIVEN** a statistics card renders
- **WHEN** the card is displayed
- **THEN** the card SHALL contain an icon representing the metric type
- **AND** the card SHALL display the metric label in smaller text
- **AND** the card SHALL display the metric value in large, prominent text
- **AND** the card SHALL have a subtle background gradient

#### Scenario: Card hover effect
- **GIVEN** user hovers over a statistics card
- **WHEN** the cursor is over the card
- **THEN** the card SHALL scale up slightly (1.05x)
- **AND** a shadow effect SHALL appear
- **AND** the transition SHALL be smooth (200ms)

#### Scenario: Dark mode styling
- **GIVEN** user has enabled dark mode
- **WHEN** the statistics cards render
- **THEN** the card backgrounds SHALL adapt to dark theme colors
- **AND** text colors SHALL have sufficient contrast
- **AND** the icons SHALL reflect the dark theme

### Requirement: Trend indicators
Statistics cards SHALL display trend indicators showing change from previous period.

#### Scenario: Positive trend display
- **GIVEN** a metric has increased compared to the previous period
- **WHEN** the card renders
- **THEN** an upward arrow icon SHALL be displayed
- **AND** the trend SHALL be colored green
- **AND** the percentage change SHALL be shown

#### Scenario: Negative trend display
- **GIVEN** a metric has decreased compared to the previous period
- **WHEN** the card renders
- **THEN** a downward arrow icon SHALL be displayed
- **AND** the trend SHALL be colored red
- **AND** the percentage change SHALL be shown

#### Scenario: No trend data
- **GIVEN** a metric has no previous period data
- **WHEN** the card renders
- **THEN** no trend indicator SHALL be displayed
- **AND** the card layout SHALL remain balanced

### Requirement: Data loading state
The statistics cards SHALL handle loading and error states gracefully.

#### Scenario: Initial loading state
- **GIVEN** user first loads the dashboard
- **WHEN** statistics data is being fetched
- **THEN** each card SHALL display a skeleton loading animation
- **AND** the skeleton SHALL match the card's final dimensions
- **AND** the loading state SHALL not block other components

#### Scenario: Data fetch failure
- **GIVEN** the statistics data fetch fails
- **WHEN** the error occurs
- **THEN** the cards SHALL display "数据加载失败" (Data load failed) message
- **AND** a retry button SHALL be available
- **AND** the error SHALL not affect other dashboard modules

#### Scenario: Empty data state
- **GIVEN** the statistics data is empty
- **WHEN** the cards render with empty values
- **THEN** all values SHALL display as "0"
- **AND** the cards SHALL remain visually consistent
- **AND** no error SHALL be displayed

### Requirement: Mock data structure
The system SHALL use mock data for statistics values.

#### Scenario: Mock data format
- **GIVEN** the statistics cards need data
- **WHEN** mock data is provided
- **THEN** the data SHALL follow this structure:
  ```typescript
  {
    todayTasks: number,
    weekTasks: number,
    completedGoals: number,
    totalStudyHours: number,
    trends: {
      todayTasks: number,  // percentage change
      weekTasks: number,
      completedGoals: number,
      totalStudyHours: number
    }
  }
  ```

#### Scenario: Mock data values
- **GIVEN** the mock data is loaded
- **WHEN** the cards render
- **THEN** todayTasks SHALL be a number between 0-10
- **AND** weekTasks SHALL be a number between 0-50
- **AND** completedGoals SHALL be a number between 0-100
- **AND** totalStudyHours SHALL be a number between 0-500
