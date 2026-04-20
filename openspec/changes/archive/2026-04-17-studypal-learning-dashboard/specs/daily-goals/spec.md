# Daily Goals Spec

## ADDED Requirements

### Requirement: Daily goals list display
The system SHALL display a list of daily learning goals with completion checkboxes.

#### Scenario: Goals list renders
- **GIVEN** user views the dashboard
- **WHEN** the daily goals section renders
- **THEN** a section titled "每日目标" (Daily Goals) SHALL be displayed
- **AND** a list of goal items SHALL be shown
- **AND** each goal item SHALL contain a checkbox and title text

#### Scenario: Empty goals list
- **GIVEN** user has no daily goals
- **WHEN** the daily goals section renders
- **THEN** a "暂无目标" (No goals yet) message SHALL be displayed
- **AND** an "添加新目标" (Add new goal) button SHALL be shown

#### Scenario: Goals list limits
- **GIVEN** user has more than 10 daily goals
- **WHEN** the goals list renders
- **THEN** only the first 10 goals SHALL be displayed
- **AND** a "查看更多" (View more) link SHALL be shown

### Requirement: Add new goal
The system SHALL allow users to add new daily goals.

#### Scenario: Add goal
- **GIVEN** user types a goal title in the input field
- **WHEN** user presses Enter or clicks the "添加" (Add) button
- **THEN** the new goal SHALL be added to the top of the list
- **AND** the input field SHALL be cleared
- **AND** the goal SHALL be persisted to localStorage

#### Scenario: Add goal validation
- **GIVEN** user attempts to add a goal
- **WHEN** the input is empty or the goal already exists
- **THEN** no goal SHALL be added
- **AND** a validation message SHALL be displayed briefly

### Requirement: Toggle goal completion
The system SHALL allow users to mark goals as complete or incomplete.

#### Scenario: Toggle completion status
- **GIVEN** user has a goal in the list
- **WHEN** user clicks the checkbox next to the goal
- **THEN** the goal SHALL toggle between complete and incomplete
- **AND** completed goals SHALL have strikethrough decoration
- **AND** the completion state SHALL be persisted to localStorage
- **AND** a smooth animation SHALL play (300ms duration)

### Requirement: Delete goal
The system SHALL allow users to delete goals from the list.

#### Scenario: Delete goal
- **GIVEN** user clicks the delete icon on a goal
- **WHEN** the confirmation prompt is confirmed
- **THEN** the goal SHALL be removed from the list
- **AND** the deletion SHALL be persisted to localStorage

#### Scenario: Cancel deletion
- **GIVEN** the delete confirmation prompt is shown
- **WHEN** user clicks "取消" (Cancel) or presses Escape
- **THEN** the prompt SHALL disappear and the goal SHALL remain

### Requirement: Goal data persistence
The system SHALL persist goals to localStorage.

#### Scenario: Data persistence
- **GIVEN** user adds, modifies, or deletes a goal
- **WHEN** the change occurs
- **THEN** the goals SHALL be saved to localStorage with key 'studypal_daily_goals'
- **AND** when user returns, goals SHALL load in the same state

#### Scenario: Error handling
- **GIVEN** localStorage is unavailable or data is corrupted
- **WHEN** the component attempts to save or load
- **THEN** the goals SHALL be kept in memory only or start empty
- **AND** no error SHALL be displayed to the user

### Requirement: Goal progress indicator
The system SHALL display a progress bar showing completed goals percentage.

#### Scenario: Progress bar display and update
- **GIVEN** user has goals in the list
- **WHEN** the goals render or completion status changes
- **THEN** a progress bar SHALL display (completed / total) * 100 percentage
- **AND** the bar color SHALL change based on completion (0-33%: red, 34-66%: yellow, 67-100%: green)

#### Scenario: All goals completed
- **GIVEN** user completes all goals
- **WHEN** the last goal is marked complete
- **THEN** the progress bar SHALL show 100%
- **AND** a congratulatory message SHALL be displayed

### Requirement: Goal data structure
Each goal SHALL have a specific data structure.

#### Scenario: Goal object format
- **GIVEN** a goal is created
- **WHEN** the goal object is formed
- **THEN** the goal SHALL have this structure:
  ```typescript
  {
    id: string,           // unique identifier
    title: string,        // goal title
    completed: boolean,   // completion status
    createdAt: string     // ISO timestamp
  }
  ```

#### Scenario: Mock initial goals
- **GIVEN** user has no saved goals
- **WHEN** the dashboard loads for the first time
- **THEN** 3-5 example goals SHALL be pre-populated
- **AND** the example goals SHALL be realistic learning tasks
