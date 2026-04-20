"""
Pydantic schemas for AI Chat functionality
"""
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class MessageCreate(BaseModel):
    """Schema for creating a new message"""
    content: str


class MessageResponse(BaseModel):
    """Schema for message response"""
    id: int
    conversation_id: int
    role: str  # 'user' or 'assistant'
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


class ConversationCreate(BaseModel):
    """Schema for creating a new conversation"""
    title: Optional[str] = "AI 助手"


class ConversationResponse(BaseModel):
    """Schema for conversation response"""
    id: int
    user_id: int
    title: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ChatMessage(BaseModel):
    """Schema for chat messages in AI format"""
    role: str
    content: str


class StreamRequest(BaseModel):
    """Schema for requesting stream response"""
    message_id: int
