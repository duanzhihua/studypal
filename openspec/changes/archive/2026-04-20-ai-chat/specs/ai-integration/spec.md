# Spec: AI Integration

## ADDED Requirements

### Requirement: System authenticates with DeepSeek API
The system SHALL securely authenticate with DeepSeek API using API key stored in environment variables.

#### Scenario: API authentication
- **WHEN** system makes request to DeepSeek API
- **THEN** system includes valid API key in Authorization header
- **AND** API key is never exposed to frontend

#### Scenario: Missing API key
- **WHEN** DEEPSEEK_API_KEY environment variable is not set
- **THEN** system logs error and returns 500 error
- **AND** error message does not expose internal details

### Requirement: System supports streaming responses from DeepSeek
The system SHALL handle streaming responses from DeepSeek API and forward to frontend via SSE.

#### Scenario: Stream response to frontend
- **WHEN** DeepSeek API returns streaming response
- **THEN** system forwards each chunk as SSE event
- **AND** each chunk contains valid JSON with `content` field

#### Scenario: Handle stream completion
- **WHEN** DeepSeek API stream ends
- **THEN** system sends SSE completion event
- **AND** system saves complete AI response to database

### Requirement: System builds AI context from user data
The system SHALL aggregate user learning data and include as context in AI requests.

#### Scenario: Build user context
- **WHEN** system prepares AI request
- **THEN** system includes user profile (level, consecutive days)
- **AND** system includes goal completion statistics
- **AND** system includes recent study activity
- **AND** system formats data as structured JSON in system prompt

#### Scenario: User without profile
- **WHEN** user has no profile data
- **THEN** system uses default context values
- **AND** AI response provides general learning advice

### Requirement: System handles DeepSeek API errors
The system SHALL handle DeepSeek API errors gracefully and return appropriate responses.

#### Scenario: API rate limit exceeded
- **WHEN** DeepSeek API returns 429 (rate limit)
- **THEN** system returns 503 error with message "AI 助手暂时繁忙，请稍后再试"

#### Scenario: API authentication failure
- **WHEN** DeepSeek API returns 401 (unauthorized)
- **THEN** system logs authentication error
- **AND** system returns 500 error with generic message

#### Scenario: API server error
- **WHEN** DeepSeek API returns 5xx error
- **THEN** system logs error details
- **AND** system returns 503 error to frontend

### Requirement: System implements request timeout
The system SHALL timeout DeepSeek API requests after 60 seconds.

#### Scenario: Request timeout
- **WHEN** DeepSeek API does not respond within 60 seconds
- **THEN** system cancels request
- **AND** system logs timeout event
- **AND** system returns 504 error to frontend

### Requirement: System implements retry mechanism for transient failures
The system SHALL retry failed DeepSeek API requests up to 2 times for transient errors.

#### Scenario: Retry on connection error
- **WHEN** DeepSeek API request fails with connection error
- **THEN** system retries request up to 2 times with exponential backoff
- **AND** system logs retry attempts

#### Scenario: Retry on 5xx server error
- **WHEN** DeepSeek API returns 500 or 503 error
- **THEN** system retries request up to 2 times
- **AND** system aggregates retry statistics

### Requirement: System validates API response format
The system SHALL validate DeepSeek API response format before processing.

#### Scenario: Invalid response format
- **WHEN** DeepSeek API returns malformed response
- **THEN** system logs validation error
- **AND** system returns 500 error to frontend
- **AND** system does not save invalid message to database

#### Scenario: Empty response content
- **WHEN** DeepSeek API returns valid JSON but empty content
- **THEN** system saves placeholder message "抱歉，我暂时无法回答这个问题"
- **AND** system logs empty response event
