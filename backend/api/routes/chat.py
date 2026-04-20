"""
Chat API Routes for AI Chat functionality
Handles conversations, messages, and streaming responses
"""
import json
import logging
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from aiosqlite import Connection
from schemas.chat import (
    MessageCreate,
    MessageResponse,
    ConversationCreate,
    ConversationResponse,
    ChatMessage
)
from core.database import get_db
from api.deps import get_current_user
from services.deepseek_client import deepseek_client
from services.user_context import build_user_context, get_chat_history

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/conversations", response_model=ConversationResponse)
async def create_conversation(
    conversation: ConversationCreate,
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    """Create a new conversation for the user"""
    try:
        cursor = await db.execute(
            """INSERT INTO conversations (user_id, title)
               VALUES (?, ?)""",
            (current_user["id"], conversation.title)
        )
        await db.commit()

        conversation_id = cursor.lastrowid

        # Fetch the created conversation
        cursor = await db.execute(
            """SELECT id, user_id, title, created_at, updated_at
               FROM conversations WHERE id = ?""",
            (conversation_id,)
        )
        row = await cursor.fetchone()

        return ConversationResponse(
            id=row[0],
            user_id=row[1],
            title=row[2],
            created_at=row[3],
            updated_at=row[4]
        )

    except Exception as e:
        logger.error(f"Error creating conversation: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create conversation"
        )


@router.get("/conversations", response_model=List[ConversationResponse])
async def get_conversations(
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    """Get all conversations for the current user"""
    try:
        cursor = await db.execute(
            """SELECT id, user_id, title, created_at, updated_at
               FROM conversations
               WHERE user_id = ?
               ORDER BY updated_at DESC""",
            (current_user["id"],)
        )
        rows = await cursor.fetchall()

        return [
            ConversationResponse(
                id=row[0],
                user_id=row[1],
                title=row[2],
                created_at=row[3],
                updated_at=row[4]
            )
            for row in rows
        ]

    except Exception as e:
        logger.error(f"Error fetching conversations: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch conversations"
        )


@router.get("/conversations/{conversation_id}/messages", response_model=List[MessageResponse])
async def get_messages(
    conversation_id: int,
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    """Get messages for a specific conversation"""
    try:
        # Verify conversation belongs to user
        cursor = await db.execute(
            """SELECT user_id FROM conversations WHERE id = ?""",
            (conversation_id,)
        )
        row = await cursor.fetchone()

        if not row or row[0] != current_user["id"]:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found"
            )

        # Get messages (limit to 50 most recent)
        cursor = await db.execute(
            """SELECT id, conversation_id, role, content, created_at
               FROM messages
               WHERE conversation_id = ?
               ORDER BY created_at DESC
               LIMIT 50""",
            (conversation_id,)
        )
        rows = await cursor.fetchall()

        # Reverse to get chronological order
        messages = [
            MessageResponse(
                id=row[0],
                conversation_id=row[1],
                role=row[2],
                content=row[3],
                created_at=row[4]
            )
            for row in reversed(rows)
        ]

        return messages

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching messages: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch messages"
        )


@router.post("/messages", response_model=MessageResponse)
async def send_message(
    message: MessageCreate,
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    """Send a message and prepare for AI response"""
    try:
        # Get or create user's conversation
        cursor = await db.execute(
            """SELECT id FROM conversations
               WHERE user_id = ?
               ORDER BY updated_at DESC
               LIMIT 1""",
            (current_user["id"],)
        )
        row = await cursor.fetchone()

        conversation_id = row[0] if row else None

        # Create conversation if none exists
        if not conversation_id:
            cursor = await db.execute(
                """INSERT INTO conversations (user_id, title) VALUES (?, ?)""",
                (current_user["id"], "AI 助手")
            )
            await db.commit()
            conversation_id = cursor.lastrowid

        # Save user message
        cursor = await db.execute(
            """INSERT INTO messages (conversation_id, role, content)
               VALUES (?, 'user', ?)""",
            (conversation_id, message.content)
        )
        await db.commit()

        message_id = cursor.lastrowid

        # Update conversation timestamp
        await db.execute(
            """UPDATE conversations SET updated_at = CURRENT_TIMESTAMP
               WHERE id = ?""",
            (conversation_id,)
        )
        await db.commit()

        # Fetch and return the message
        cursor = await db.execute(
            """SELECT id, conversation_id, role, content, created_at
               FROM messages WHERE id = ?""",
            (message_id,)
        )
        row = await cursor.fetchone()

        return MessageResponse(
            id=row[0],
            conversation_id=row[1],
            role=row[2],
            content=row[3],
            created_at=row[4]
        )

    except Exception as e:
        logger.error(f"Error sending message: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send message"
        )


@router.get("/stream/{message_id}")
async def stream_ai_response(
    message_id: int,
    token: str,
    db: Connection = Depends(get_db)
):
    """Stream AI response using Server-Sent Events"""
    from core.security import decode_token

    try:
        # Verify token from query parameter (EventSource doesn't support headers)
        payload = decode_token(token)
        if payload is None or payload.get("type") != "access":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token 无效或已过期"
            )

        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token 缺少用户信息"
            )

        # Verify user exists
        cursor = await db.execute(
            "SELECT id, email FROM users WHERE id = ?",
            (int(user_id),)
        )
        user = await cursor.fetchone()

        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="用户不存在"
            )

        current_user = {"id": user[0], "email": user[1]}

        # Verify message belongs to user's conversation
        cursor = await db.execute(
            """SELECT m.conversation_id, m.content, c.user_id
               FROM messages m
               JOIN conversations c ON m.conversation_id = c.id
               WHERE m.id = ?""",
            (message_id,)
        )
        row = await cursor.fetchone()

        if not row or row[2] != current_user["id"]:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Message not found"
            )

        conversation_id = row[0]
        user_message = row[1]

        # Get chat history and user context
        chat_history = await get_chat_history(current_user["id"], db=db)
        user_context = await build_user_context(current_user["id"], db)

        # Prepare messages for DeepSeek API
        messages = [
            ChatMessage(role=msg["role"], content=msg["content"]).model_dump()
            for msg in chat_history[-20:]  # Last 20 messages for context
        ]

        # Generate AI response
        async def generate():
            """SSE stream generator"""
            full_response = ""

            try:
                async for chunk in deepseek_client.chat_stream(messages, user_context):
                    full_response += chunk

                    # Send SSE event
                    data = json.dumps({"content": chunk})
                    yield f"data: {data}\n\n"

                # Save complete AI response to database
                await db.execute(
                    """INSERT INTO messages (conversation_id, role, content)
                       VALUES (?, 'assistant', ?)""",
                    (conversation_id, full_response)
                )
                await db.execute(
                    """UPDATE conversations SET updated_at = CURRENT_TIMESTAMP
                       WHERE id = ?""",
                    (conversation_id,)
                )
                await db.commit()

                # Send completion event
                yield "data: [DONE]\n\n"

            except Exception as e:
                logger.error(f"Error in stream generation: {e}")
                error_data = json.dumps({"error": str(e)})
                yield f"data: {error_data}\n\n"

        return StreamingResponse(
            generate(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no"
            }
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in stream endpoint: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to stream response"
        )
