# Spec: Courses

## Purpose

Course management functionality for the StudyPal learning platform.

## Requirements

### Requirement: User can view course list
The system SHALL display a list of available courses to the user.

#### Scenario: View course list
- **WHEN** authenticated user navigates to "/courses" route
- **THEN** system displays course list page
- **AND** page shows all available courses with title, description, progress, and thumbnail
- **AND** courses are organized by category

#### Scenario: Filter courses by category
- **WHEN** user selects a category from filter dropdown
- **THEN** system filters course list to show only courses in selected category
- **AND** displays count of filtered courses

#### Scenario: Empty course list
- **WHEN** no courses are available or filter returns no results
- **THEN** system displays empty state message with helpful text

### Requirement: User can view course details
The system SHALL allow users to view detailed information about a specific course.

#### Scenario: View course details
- **WHEN** user clicks on a course card
- **THEN** system opens course detail modal/page
- **AND** displays course title, full description, total lessons, completed lessons, and progress percentage

#### Scenario: Course with progress
- **WHEN** user has started a course with progress
- **THEN** system displays visual progress bar
- **AND** shows "X of Y lessons completed" text

### Requirement: User can track course progress
The system SHALL display learning progress for each course.

#### Scenario: Display progress indicator
- **WHEN** course list page is loaded
- **THEN** each course card displays progress bar
- **AND** progress percentage is shown

#### Scenario: Update progress indicator
- **WHEN** user completes a lesson in a course
- **THEN** system updates course progress in the list
- **AND** progress bar reflects new percentage

### Requirement: Courses are organized by category
The system SHALL categorize courses for easy navigation.

#### Scenario: Display category filter
- **WHEN** user visits courses page
- **THEN** system displays category filter with all available categories
- **AND** "All Categories" is selected by default

#### Scenario: Category selection persists
- **WHEN** user navigates away and returns to courses page
- **THEN** system remembers last selected category filter
