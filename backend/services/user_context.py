"""
User Context Service for AI Chat
Aggregates user learning data to provide personalized AI responses
"""
import logging
from typing import Dict, Any, Optional
from aiosqlite import Connection
from datetime import date

logger = logging.getLogger(__name__)


async def build_user_context(user_id: int, db: Connection) -> Dict[str, Any]:
    """
    Build user context dictionary for AI personalization

    Args:
        user_id: User ID from JWT token
        db: Database connection

    Returns:
        Dictionary containing user learning data
    """
    context = {
        "user_id": user_id,
        "consecutive_days": 0,
        "level": 1,
        "total_goals": 0,
        "completed_goals": 0,
        "completion_rate": 0,
        "last_study_date": None
    }

    try:
        # Fetch profile data
        profile = await _get_user_profile(user_id, db)
        if profile:
            context["consecutive_days"] = profile.get("consecutive_days", 0)
            context["level"] = profile.get("level", 1)
            context["last_study_date"] = profile.get("last_study_date")

        # Fetch goal statistics
        goal_stats = await _get_goal_statistics(user_id, db)
        context["total_goals"] = goal_stats.get("total", 0)
        context["completed_goals"] = goal_stats.get("completed", 0)

        # Calculate completion rate
        if context["total_goals"] > 0:
            context["completion_rate"] = int(
                (context["completed_goals"] / context["total_goals"]) * 100
            )

        logger.info(f"Built context for user {user_id}: {context}")

    except Exception as e:
        logger.error(f"Error building user context: {e}")
        # Return default context on error

    return context


async def _get_user_profile(user_id: int, db: Connection) -> Optional[Dict[str, Any]]:
    """Fetch user profile data"""
    try:
        cursor = await db.execute(
            """SELECT consecutive_days, level, last_study_date
               FROM profiles WHERE user_id = ?""",
            (user_id,)
        )
        row = await cursor.fetchone()

        if row:
            return {
                "consecutive_days": row[0] or 0,
                "level": row[1] or 1,
                "last_study_date": row[2]
            }

    except Exception as e:
        logger.error(f"Error fetching user profile: {e}")

    return None


async def _get_goal_statistics(user_id: int, db: Connection) -> Dict[str, int]:
    """Fetch today's goal statistics"""
    try:
        # Get today's goals
        cursor = await db.execute(
            """SELECT COUNT(*), SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END)
               FROM goals
               WHERE user_id = ?
               AND DATE(created_at) = DATE('now')""",
            (user_id,)
        )
        row = await cursor.fetchone()

        if row:
            return {
                "total": row[0] or 0,
                "completed": row[1] or 0
            }

    except Exception as e:
        logger.error(f"Error fetching goal statistics: {e}")

    return {"total": 0, "completed": 0}


async def get_chat_history(user_id: int, limit: int = 50, db: Connection = None) -> list:
    """
    Get user's chat message history

    Args:
        user_id: User ID
        limit: Maximum number of messages to return
        db: Database connection

    Returns:
        List of message dictionaries
    """
    if not db:
        return []

    try:
        # Get or create user's conversation
        cursor = await db.execute(
            """SELECT id FROM conversations
               WHERE user_id = ?
               ORDER BY updated_at DESC
               LIMIT 1""",
            (user_id,)
        )
        row = await cursor.fetchone()

        if not row:
            return []

        conversation_id = row[0]

        # Get messages
        cursor = await db.execute(
            """SELECT role, content, created_at
               FROM messages
               WHERE conversation_id = ?
               ORDER BY created_at ASC
               LIMIT ?""",
            (conversation_id, limit)
        )
        rows = await cursor.fetchall()

        return [
            {
                "role": row[0],
                "content": row[1],
                "created_at": row[2]
            }
            for row in rows
        ]

    except Exception as e:
        logger.error(f"Error fetching chat history: {e}")
        return []
