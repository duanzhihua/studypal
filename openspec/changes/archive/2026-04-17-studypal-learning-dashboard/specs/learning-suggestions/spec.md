# Learning Suggestions Spec

## ADDED Requirements

### Requirement: AI suggestions panel display
The system SHALL display a panel showing AI-powered learning suggestions based on user activity.

#### Scenario: Suggestions panel renders
- **GIVEN** user views the dashboard
- **WHEN** the learning suggestions component renders
- **THEN** a section titled "AI 学习建议" (AI Learning Suggestions) SHALL be displayed
- **AND** a list of up to 5 suggestion cards SHALL be shown

#### Scenario: Empty state
- **GIVEN** the system has no suggestions to display
- **WHEN** the suggestions panel renders
- **THEN** a "暂无建议" (No suggestions available) message SHALL be displayed

### Requirement: Suggestion types and priority
Each suggestion SHALL have a type and priority level that affects its display.

#### Scenario: Suggestion display by type and priority
- **GIVEN** suggestions of different types (tip/warning/suggestion) and priorities (high/medium/low) are available
- **WHEN** the suggestions render
- **THEN** each card SHALL display the appropriate icon (lightbulb/warning triangle/sparkle) and color accent (blue/orange/purple)
- **AND** high-priority items SHALL appear first with a red "重要" badge and pulsing animation
- **AND** low-priority items SHALL appear last with lower opacity

### Requirement: Suggestion content
Each suggestion SHALL contain specific information to help the user improve their learning.

#### Scenario: Suggestion content display
- **GIVEN** a suggestion is displayed
- **WHEN** the suggestion card renders
- **THEN** the content SHALL include specific metrics or data points
- **AND** the content SHALL be 50-150 characters, truncated with "..." if longer
- **AND** the card SHALL maintain a consistent height

### Requirement: Mock suggestions data
The system SHALL use mock data for AI suggestions.

#### Scenario: Mock data structure
- **GIVEN** the learning suggestions component loads
- **WHEN** mock data is provided
- **THEN** the data SHALL follow this structure:
  ```typescript
  {
    id: string,
    type: 'tip' | 'warning' | 'suggestion',
    priority: 'high' | 'medium' | 'low',
    content: string
  }[]
  ```

#### Scenario: Example mock suggestions
- **GIVEN** the mock data is loaded
- **WHEN** the suggestions render
- **THEN** example suggestions SHALL include:
  - "建议增加 TypeScript 类型练习，覆盖率 45% 低于推荐的 60%"
  - "学习时长比上周增加 20%，保持这个势头！"
  - "已连续 7 天完成每日目标，考虑设置更有挑战性的目标"

### Requirement: Suggestion refresh
The system SHALL provide a way to refresh suggestions.

#### Scenario: Refresh suggestions
- **GIVEN** user views the suggestions panel
- **WHEN** user clicks the refresh button or 5 minutes have passed
- **THEN** the suggestions SHALL reload with a loading animation
- **AND** new mock suggestions SHALL be displayed

#### Scenario: Refresh failure
- **GIVEN** the refresh operation fails
- **WHEN** the error occurs
- **THEN** an error message SHALL be displayed
- **AND** the previous suggestions SHALL remain visible

### Requirement: Suggestion dismissal
The system SHALL allow users to dismiss suggestions.

#### Scenario: Dismiss suggestion
- **GIVEN** user clicks the dismiss (X) button on a suggestion
- **WHEN** the click event fires
- **THEN** the suggestion SHALL be removed from the list
- **AND** the dismissal SHALL be persisted to localStorage

#### Scenario: Dismiss all
- **GIVEN** user clicks "全部忽略" (Dismiss all)
- **WHEN** the confirmation is confirmed
- **THEN** all suggestions SHALL be dismissed
- **AND** the empty state SHALL be displayed
