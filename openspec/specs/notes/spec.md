# Spec: Notes

## Purpose

Note-taking and organization functionality for the StudyPal learning platform.

## Requirements

### Requirement: User can view notes list
The system SHALL display a list of user's notes.

#### Scenario: View notes list
- **WHEN** authenticated user navigates to "/notes" route
- **THEN** system displays notes list page
- **AND** page shows all notes with title, preview, category, and date

#### Scenario: Filter notes by category
- **WHEN** user selects a category from filter
- **THEN** system filters notes to show only notes in selected category

#### Scenario: Empty notes list
- **WHEN** user has no notes
- **THEN** system displays empty state with "Create your first note" message

### Requirement: User can create new notes
The system SHALL allow users to create new notes.

#### Scenario: Create note
- **WHEN** user clicks "New Note" button
- **THEN** system opens note editor
- **AND** user can enter title and content
- **AND** system saves note when user clicks "Save"

#### Scenario: Cancel note creation
- **WHEN** user clicks "Cancel" in note editor
- **THEN** system closes editor without saving
- **AND** returns to notes list

#### Scenario: Create note with category
- **WHEN** user creates a note
- **THEN** system allows user to select or create category
- **AND** category is saved with note

### Requirement: User can edit existing notes
The system SHALL allow users to edit their existing notes.

#### Scenario: Open note for editing
- **WHEN** user clicks on a note in the list
- **THEN** system opens note editor with existing content
- **AND** title and content are pre-populated

#### Scenario: Save edited note
- **WHEN** user modifies note content and clicks "Save"
- **THEN** system updates note with new content
- **AND** displays "Note saved" confirmation
- **AND** returns to notes list

#### Scenario: Cancel note editing
- **WHEN** user clicks "Cancel" without saving changes
- **THEN** system prompts to confirm unsaved changes
- **AND** discards changes if confirmed

### Requirement: User can delete notes
The system SHALL allow users to delete their notes.

#### Scenario: Delete note
- **WHEN** user clicks "Delete" button on a note
- **THEN** system prompts for confirmation
- **AND** deletes note if user confirms
- **AND** removes note from list

#### Scenario: Cancel delete
- **WHEN** user clicks "Delete" but cancels confirmation
- **THEN** system keeps note
- **AND** note remains in list

### Requirement: User can add tags to notes
The system SHALL allow users to tag notes for organization.

#### Scenario: Add tags to note
- **WHEN** user creates or edits a note
- **THEN** system allows adding multiple tags
- **AND** tags are displayed on note card in list

#### Scenario: Filter notes by tag
- **WHEN** user clicks on a tag
- **THEN** system filters notes to show only notes with that tag

### Requirement: Notes support markdown formatting
The system SHALL render markdown content in notes.

#### Scenario: Display markdown in note
- **WHEN** note contains markdown formatting (headers, lists, code blocks)
- **THEN** system renders formatted content correctly
- **AND** code blocks have syntax highlighting
