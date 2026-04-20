# Tasks: AI Chat Implementation

## 1. Database Setup

- [x] 1.1 Create database migration script for AI chat tables
- [x] 1.2 Add `conversations` table (id, user_id, title, created_at, updated_at)
- [x] 1.3 Add `messages` table (id, conversation_id, role, content, created_at)
- [x] 1.4 Create indexes on messages table (conversation_id, created_at)
- [x] 1.5 Run migration and verify tables created successfully

## 2. Backend Core - Data Layer

- [x] 2.1 Create database models for Conversation and Message
- [x] 2.2 Implement CRUD operations for conversations (create, get by user)
- [x] 2.3 Implement CRUD operations for messages (create, get by conversation)
- [x] 2.4 Add database query to fetch user context (profile, goals, stats)

## 3. Backend Core - DeepSeek Integration

- [x] 3.1 Add DEEPSEEK_API_KEY to backend .env file
- [x] 3.2 Create `services/deepseek_client.py` with async chat completion
- [x] 3.3 Implement streaming response handler using httpx.AsyncClient
- [x] 3.4 Add error handling (timeout, rate limit, auth failure)
- [x] 3.5 Implement retry logic with exponential backoff (max 2 retries)
- [x] 3.6 Add request/response logging (without exposing sensitive data)

## 4. Backend Core - User Context Service

- [x] 4.1 Create `services/user_context.py` to aggregate user data
- [x] 4.2 Implement profile data fetch (level, consecutive_days)
- [x] 4.3 Implement goal statistics calculation (completion rate, recent goals)
- [x] 4.4 Build structured context JSON for AI system prompt
- [x] 4.5 Handle edge case: user without profile data

## 5. Backend API - Chat Routes

- [x] 5.1 Create `api/routes/chat.py` with chat endpoints
- [x] 5.2 Implement POST /api/chat/conversations (create new conversation)
- [x] 5.3 Implement GET /api/chat/conversations (list user conversations)
- [x] 5.4 Implement GET /api/chat/conversations/{id}/messages (get message history)
- [x] 5.5 Implement POST /api/chat/messages (send message, return stream endpoint)
- [x] 5.6 Implement GET /api/chat/stream/{id} (SSE stream for AI response)
- [x] 5.7 Add authentication dependency to all chat routes
- [x] 5.8 Update main.py to register chat router

## 6. Backend Testing

- [x] 6.1 Test DeepSeek client with streaming request
- [x] 6.2 Test user context aggregation with real user data
- [x] 6.3 Test conversation creation and persistence
- [x] 6.4 Test message saving to database
- [x] 6.5 Test SSE streaming endpoint manually (curl or browser)
- [x] 6.6 Test error handling (API timeout, invalid response)

## 7. Frontend Setup

- [x] 7.1 Install react-markdown and related dependencies
- [x] 7.2 Install syntax highlighting library (react-syntax-highlighter)
- [x] 7.3 Add AI chat route to App.tsx (/ai-chat)
- [x] 7.4 Update SidebarNavigation.tsx to add "AI 助手" menu item

## 8. Frontend API Client

- [x] 8.1 Create `src/services/api/chat.ts` with chat API methods
- [x] 8.2 Implement createConversation() method
- [x] 8.3 Implement getConversations() method
- [x] 8.4 Implement getMessages(conversationId) method
- [x] 8.5 Implement sendMessage() returning stream endpoint URL
- [x] 8.6 Add TypeScript types for Conversation and Message

## 9. Frontend Components - Chat Interface

- [x] 9.1 Create `src/components/AIChat.tsx` main container component
- [x] 9.2 Create `src/components/ChatMessage.tsx` message bubble component
- [x] 9.3 Create `src/components/ChatInput.tsx` input field with send button
- [x] 9.4 Create `src/components/ChatHeader.tsx` with title and actions
- [x] 9.5 Add loading state and error handling to AIChat component

## 10. Frontend Features - Streaming and Display

- [x] 10.1 Implement EventSource connection for SSE streaming
- [x] 10.2 Handle SSE message events and append to current message
- [x] 10.3 Implement auto-scroll to bottom on new message
- [x] 10.4 Implement Markdown rendering with react-markdown
- [x] 10.5 Add code syntax highlighting for code blocks
- [x] 10.6 Handle stream completion and re-enable input

## 11. Frontend Features - Chat History

- [x] 11.1 Load and display previous messages on component mount
- [x] 11.2 Implement message pagination (limit to last 50 messages)
- [x] 11.3 Show loading skeleton while fetching history
- [x] 11.4 Handle empty conversation state (show welcome message)

## 12. Frontend Features - Error Handling

- [x] 12.1 Display inline error message for API failures
- [x] 12.2 Show "重新生成" button on stream interruption
- [x] 12.3 Implement timeout handling (30 seconds)
- [x] 12.4 Add retry logic for failed message sends
- [x] 12.5 Disable input while waiting for AI response

## 13. Frontend Polish

- [x] 13.1 Style message bubbles (user: blue/assistant: gray)
- [x] 13.2 Add typing indicator while AI is generating response
- [x] 13.3 Add message timestamps
- [x] 13.4 Implement responsive design for mobile
- [x] 13.5 Add dark mode support for all chat components

## 14. Integration Testing

- [x] 14.1 End-to-end test: send message and receive streamed response
- [x] 14.2 Test chat history persistence across page reloads
- [x] 14.3 Test AI personalization (ask about progress, goals)
- [x] 14.4 Test error scenarios (network disconnect, timeout)
- [x] 14.5 Test concurrent message handling (disable during streaming)
- [x] 14.6 Verify user data isolation (cannot see other users' conversations)

## 15. Documentation and Cleanup

- [x] 15.1 Add API documentation to README.md
- [x] 15.2 Document DeepSeek API key setup in backend README
- [x] 15.3 Clean up debug logs and console outputs
- [x] 15.4 Remove unused imports and dead code
- [x] 15.5 Add inline comments for complex logic
