/**
 * AI Chat Component
 * Main chat interface with streaming support
 */
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { chatApi } from '../services/api/chat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import ChatHeader from './ChatHeader';
import { MessageSquare } from 'lucide-react';

interface ChatMessage {
  id?: number;
  roleId: string; // Unique ID for React keys
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export default function AIChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  // Load chat history on mount
  useEffect(() => {
    loadChatHistory();
    return () => {
      // Cleanup EventSource on unmount
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
    };
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    try {
      setIsLoading(true);
      const conversations = await chatApi.getConversations();

      if (conversations.length > 0) {
        const conversationId = conversations[0].id;
        const history = await chatApi.getMessages(conversationId);

        setMessages(
          history.map((msg) => ({
            id: msg.id,
            roleId: msg.id.toString(),
            role: msg.role,
            content: msg.content,
            timestamp: new Date(msg.created_at)
          }))
        );
      } else {
        // Show welcome message for new users
        setMessages([{
          roleId: 'welcome',
          role: 'assistant',
          content: `你好 ${user?.email}！我是你的 AI 学习助手。我可以帮助你：\n\n- 制定学习计划\n- 分析学习进度\n- 提供个性化建议\n- 解答学习问题\n\n有什么可以帮助你的吗？`
        }]);
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
      setError('加载对话历史失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isStreaming) return;

    // Generate unique IDs for new messages
    const userRoleId = `user-${Date.now()}`;
    const assistantRoleId = `assistant-${Date.now()}`;

    // Add user message immediately
    const userMessage: ChatMessage = {
      roleId: userRoleId,
      role: 'user',
      content: content.trim()
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsStreaming(true);
    setError(null);

    try {
      // Send message to backend
      const response = await chatApi.sendMessage(userMessage.content);

      // Add placeholder for assistant response
      setMessages((prev) => [
        ...prev,
        { roleId: assistantRoleId, role: 'assistant', content: '' }
      ]);

      // Setup EventSource for streaming
      await streamResponse(response.id, assistantRoleId);
    } catch (err: any) {
      console.error('Failed to send message:', err);
      setError(err.response?.data?.detail || '发送消息失败');
      setIsStreaming(false);
    }
  };

  const streamResponse = async (messageId: number, roleId: string) => {
    const token = localStorage.getItem('access_token');
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    const streamUrl = `${baseUrl}/api/chat/stream/${messageId}?token=${token}`;

    // Close any existing EventSource
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    return new Promise<void>((resolve, reject) => {
      const eventSource = new EventSource(streamUrl);
      eventSourceRef.current = eventSource;

      eventSource.onmessage = (event) => {
        const data = event.data;

        if (data === '[DONE]') {
          eventSource.close();
          setIsStreaming(false);
          resolve();
          return;
        }

        try {
          const parsed = JSON.parse(data);

          if (parsed.error) {
            setError('AI 助手响应出错');
            eventSource.close();
            setIsStreaming(false);
            reject(new Error(parsed.error));
            return;
          }

          if (parsed.content) {
            setMessages((prev) => {
              return prev.map((msg) => {
                if (msg.roleId === roleId) {
                  return {
                    ...msg,
                    content: msg.content + parsed.content
                  };
                }
                return msg;
              });
            });
          }
        } catch (e) {
          console.error('Failed to parse SSE data:', e);
        }
      };

      eventSource.onerror = (err) => {
        console.error('EventSource error:', err);
        eventSource.close();
        setError('连接中断，请重试');
        setIsStreaming(false);
        reject(err);
      };
    });
  };

  const handleRetry = () => {
    // Find last user message and retry
    const lastUserMessageIndex = messages
      .map((m, i) => ({ msg: m, index: i }))
      .filter(({ msg }) => msg.role === 'user')
      .pop()?.index;

    if (lastUserMessageIndex !== undefined) {
      const lastUserMessage = messages[lastUserMessageIndex];
      // Remove failed assistant response
      setMessages((prev) => prev.slice(0, lastUserMessageIndex + 1));
      // Retry sending
      handleSendMessage(lastUserMessage.content);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.roleId}
              role={message.role}
              content={message.content}
              timestamp={message.timestamp}
            />
          ))}

          {isStreaming && (
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="inline-block px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-red-600 dark:text-red-400 mb-2">{error}</p>
              <button
                onClick={handleRetry}
                className="text-sm text-red-600 dark:text-red-400 hover:underline"
              >
                重新生成
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput onSend={handleSendMessage} disabled={isStreaming} />
    </div>
  );
}
