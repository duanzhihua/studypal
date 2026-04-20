# Spec: AI Chat

## ADDED Requirements

### Requirement: User can access AI chat interface
The system SHALL provide a chat interface for users to communicate with AI learning assistant.

#### Scenario: Navigate to AI chat
- **WHEN** authenticated user clicks "AI 助手" in sidebar navigation
- **THEN** system displays the AI chat interface

#### Scenario: Unauthenticated user cannot access AI chat
- **WHEN** unauthenticated user attempts to access AI chat
- **THEN** system redirects to login page

### Requirement: User can send messages to AI
The system SHALL allow users to send text messages to AI assistant.

#### Scenario: Send text message
- **WHEN** user types a message and clicks send (or presses Enter)
- **THEN** system displays user message in chat bubble
- **AND** system sends message to backend API
- **AND** system clears input field

#### Scenario: Empty message validation
- **WHEN** user attempts to send empty message
- **THEN** system prevents sending and displays validation hint

### Requirement: AI responses are streamed in real-time
The system SHALL stream AI responses character-by-character using Server-Sent Events (SSE).

#### Scenario: Streamed AI response
- **WHEN** AI generates a response
- **THEN** system displays response tokens as they arrive
- **AND** chat interface auto-scrolls to latest message

#### Scenario: Stream completion
- **WHEN** AI response stream completes
- **THEN** system displays completion indicator
- **AND** system enables message input for next message

### Requirement: Chat history is persisted
The system SHALL save all user messages and AI responses to database.

#### Scenario: Save conversation
- **WHEN** user sends a message or receives AI response
- **THEN** system saves message to database with conversation context

#### Scenario: Load chat history
- **WHEN** user opens AI chat interface
- **THEN** system loads and displays recent chat history (last 50 messages)

### Requirement: Chat interface supports Markdown rendering
The system SHALL render AI responses with Markdown formatting support.

#### Scenario: Markdown display
- **WHEN** AI response contains Markdown (headers, lists, code blocks)
- **THEN** system renders formatted content correctly
- **AND** code blocks have syntax highlighting

#### Scenario: Auto-scroll on new content
- **WHEN** new message token arrives (streaming)
- **THEN** system automatically scrolls to bottom of chat

### Requirement: System handles connection errors gracefully
The system SHALL display appropriate error messages when connection issues occur.

#### Scenario: Network error during streaming
- **WHEN** network connection fails during AI response streaming
- **THEN** system displays error message "连接中断，请重试"
- **AND** system shows "重新生成" button

#### Scenario: API timeout
- **WHEN** AI response times out (30 seconds)
- **THEN** system displays timeout message "AI 助手响应超时"
- **AND** system allows user to retry

### Requirement: User can regenerate AI response
The system SHALL allow users to request regeneration of the last AI response.

#### Scenario: Regenerate response
- **WHEN** user clicks "重新生成" button after error or completion
- **THEN** system resends last user message to AI
- **AND** system replaces previous AI response with new one
