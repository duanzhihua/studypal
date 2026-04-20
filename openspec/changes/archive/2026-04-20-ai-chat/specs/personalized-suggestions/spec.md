# Spec: Personalized Suggestions

## ADDED Requirements

### Requirement: AI provides suggestions based on user level
The system SHALL generate learning suggestions appropriate for user's current level.

#### Scenario: New user suggestions
- **WHEN** user level is 1 (beginner)
- **THEN** AI suggestions focus on building consistent study habits
- **AND** AI suggests starting with small, achievable goals

#### Scenario: Advanced user suggestions
- **WHEN** user level is 3 or 4
- **THEN** AI suggestions include advanced learning strategies
- **AND** AI suggests challenges to maintain motivation

### Requirement: AI provides suggestions based on consecutive study days
The system SHALL provide encouragement or reminders based on user's study streak.

#### Scenario: Strong streak encouragement
- **WHEN** user has 7+ consecutive study days
- **THEN** AI acknowledges achievement and encourages consistency
- **AND** AI suggests maintaining current pace

#### Scenario: Streak at risk reminder
- **WHEN** user last studied 2+ days ago
- **THEN** AI gently reminds about streak
- **AND** AI suggests small action to maintain progress

#### Scenario: Broken streak support
- **WHEN** user's consecutive days reset to 1
- **THEN** AI provides supportive message
- **AND** AI emphasizes that consistency matters more than perfection

### Requirement: AI provides suggestions based on goal completion
The system SHALL analyze goal completion patterns and provide relevant suggestions.

#### Scenario: High completion rate
- **WHEN** user completes 80%+ of daily goals
- **THEN** AI congratulates user
- **AND** AI suggests gradually increasing goal difficulty

#### Scenario: Low completion rate
- **WHEN** user completes less than 30% of daily goals
- **THEN** AI provides constructive feedback
- **AND** AI suggests breaking goals into smaller tasks

#### Scenario: Inconsistent completion
- **WHEN** user's goal completion varies significantly day-to-day
- **THEN** AI suggests realistic goal setting
- **AND** AI recommends focusing on 1-2 key goals per day

### Requirement: AI responds to user-specific questions
The system SHALL answer user questions in context of their learning data.

#### Scenario: User asks about progress
- **WHEN** user asks "我最近学习怎么样？"
- **THEN** AI provides summary of recent statistics
- **AND** AI highlights achievements and areas for improvement

#### Scenario: User asks for study advice
- **WHEN** user asks "如何提高学习效率？"
- **THEN** AI provides suggestions based on user's actual patterns
- **AND** AI avoids generic advice when specific patterns are available

#### Scenario: User asks about goals
- **WHEN** user asks "今天的目标完成得怎么样？"
- **THEN** AI reports current day's goal completion status
- **AND** AI encourages remaining goals if any

### Requirement: AI maintains consistent persona
The system SHALL ensure AI responses maintain a supportive, encouraging learning assistant persona.

#### Scenario: Encouraging tone
- **WHEN** AI provides any response
- **THEN** response maintains friendly, supportive tone
- **AND** response avoids judgment or criticism

#### Scenario: Structured responses
- **WHEN** AI provides learning suggestions
- **THEN** response uses clear structure (bullet points or numbered list)
- **AND** response highlights actionable items

### Requirement: System provides context to AI securely
The system SHALL include user context in AI requests without exposing sensitive data in logs.

#### Scenario: Context injection
- **WHEN** system builds AI request
- **THEN** system includes user learning statistics in system prompt
- **AND** system does not log user email or other PII in AI request logs

#### Scenario: Context anonymization
- **WHEN** logging AI requests for debugging
- **THEN** system replaces user ID with anonymized identifier
- **AND** system aggregates statistics without individual user data
