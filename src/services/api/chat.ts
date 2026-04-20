/**
 * Chat API Client
 * Handles all chat-related API calls
 */
import apiClient from './client';

// Types
export interface Message {
  id: number;
  conversation_id: number;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface Conversation {
  id: number;
  user_id: number;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface CreateMessageRequest {
  content: string;
}

export interface CreateConversationRequest {
  title?: string;
}

// API Methods
export const chatApi = {
  /**
   * Get all conversations for the current user
   */
  async getConversations(): Promise<Conversation[]> {
    const response = await apiClient.get<Conversation[]>('/api/chat/conversations');
    return response.data;
  },

  /**
   * Get messages for a specific conversation
   */
  async getMessages(conversationId: number): Promise<Message[]> {
    const response = await apiClient.get<Message[]>(`/api/chat/conversations/${conversationId}/messages`);
    return response.data;
  },

  /**
   * Create a new conversation
   */
  async createConversation(data?: CreateConversationRequest): Promise<Conversation> {
    const response = await apiClient.post<Conversation>('/api/chat/conversations', data || {});
    return response.data;
  },

  /**
   * Send a message and get the message ID for streaming
   */
  async sendMessage(content: string): Promise<Message> {
    const response = await apiClient.post<Message>('/api/chat/messages', { content });
    return response.data;
  },

  /**
   * Get the stream URL for a message
   */
  getStreamUrl(messageId: number): string {
    return `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/chat/stream/${messageId}`;
  }
};
