"""
DeepSeek API Client for AI Chat functionality
Handles streaming responses with retry logic and error handling
"""
import asyncio
import json
import logging
from typing import AsyncIterator, Dict, List, Any
import httpx
from core.config import settings

logger = logging.getLogger(__name__)


class DeepSeekClient:
    """Client for DeepSeek API with streaming support"""

    def __init__(self):
        self.api_key = settings.DEEPSEEK_API_KEY
        self.base_url = "https://api.deepseek.com/v1"
        self.timeout = 60.0  # 60 seconds timeout
        self.max_retries = 2
        self.retry_delay = 1.0  # Initial retry delay in seconds

    async def chat_stream(
        self,
        messages: List[Dict[str, str]],
        user_context: Dict[str, Any] = None
    ) -> AsyncIterator[str]:
        """
        Stream chat completion from DeepSeek API

        Args:
            messages: List of chat messages with role and content
            user_context: Optional user data for personalization

        Yields:
            str: Content chunks from streaming response
        """
        # Prepare system message with user context
        system_message = self._build_system_message(user_context)

        # Prepare request payload
        request_messages = [{"role": "system", "content": system_message}]
        request_messages.extend(messages)

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        payload = {
            "model": "deepseek-chat",
            "messages": request_messages,
            "stream": True,
            "temperature": 0.7,
            "max_tokens": 2000
        }

        # Retry logic
        for attempt in range(self.max_retries + 1):
            try:
                async with httpx.AsyncClient(timeout=self.timeout) as client:
                    async with client.stream(
                        "POST",
                        f"{self.base_url}/chat/completions",
                        headers=headers,
                        json=payload
                    ) as response:
                        if response.status_code != 200:
                            error_text = await response.aread()
                            logger.error(f"DeepSeek API error: {response.status_code} - {error_text}")

                            # Handle specific error codes
                            if response.status_code == 401:
                                raise RuntimeError("DeepSeek API authentication failed")
                            elif response.status_code == 429:
                                if attempt < self.max_retries:
                                    await asyncio.sleep(self.retry_delay * (2 ** attempt))
                                    continue
                                raise RuntimeError("DeepSeek API rate limit exceeded")
                            elif response.status_code >= 500:
                                if attempt < self.max_retries:
                                    await asyncio.sleep(self.retry_delay * (2 ** attempt))
                                    continue
                                raise RuntimeError("DeepSeek API server error")
                            else:
                                raise RuntimeError(f"DeepSeek API error: {response.status_code}")

                        # Stream response
                        async for line in response.aiter_lines():
                            if line.startswith("data: "):
                                data_str = line[6:]  # Remove "data: " prefix

                                if data_str == "[DONE]":
                                    return

                                try:
                                    data = json.loads(data_str)
                                    content = data.get("choices", [{}])[0].get("delta", {}).get("content", "")

                                    if content:
                                        logger.debug(f"DeepSeek response chunk: {content[:50]}...")
                                        yield content

                                except json.JSONDecodeError as e:
                                    logger.warning(f"Failed to parse SSE data: {e}")
                                    continue

                        return  # Successful completion

            except httpx.TimeoutException:
                logger.error(f"DeepSeek API timeout on attempt {attempt + 1}")
                if attempt < self.max_retries:
                    await asyncio.sleep(self.retry_delay * (2 ** attempt))
                    continue
                raise RuntimeError("DeepSeek API timeout")

            except httpx.NetworkError as e:
                logger.error(f"DeepSeek API network error on attempt {attempt + 1}: {e}")
                if attempt < self.max_retries:
                    await asyncio.sleep(self.retry_delay * (2 ** attempt))
                    continue
                raise RuntimeError(f"DeepSeek API network error: {str(e)}")

            except RuntimeError as e:
                # Re-raise runtime errors (auth, rate limit, etc.)
                raise e

            except Exception as e:
                logger.error(f"Unexpected error in DeepSeek API call: {e}")
                if attempt < self.max_retries:
                    await asyncio.sleep(self.retry_delay * (2 ** attempt))
                    continue
                raise RuntimeError(f"DeepSeek API unexpected error: {str(e)}")

    def _build_system_message(self, user_context: Dict[str, Any] = None) -> str:
        """
        Build system message with user context for personalized responses

        Args:
            user_context: Dictionary containing user learning data

        Returns:
            str: System prompt message
        """
        base_prompt = """你是一个友善的学习助手，帮助学生提高学习效率和体验。

你的回复应该：
- 保持支持和鼓励的语气
- 提供实用、可执行的建议
- 使用清晰的结构（要点或编号列表）
- 根据用户实际情况提供个性化建议"""

        if not user_context:
            return base_prompt

        # Add user context to system prompt
        context_info = []

        if "consecutive_days" in user_context:
            days = user_context["consecutive_days"]
            if days >= 7:
                context_info.append(f"用户已连续学习 {days} 天，表现优秀")
            elif days >= 3:
                context_info.append(f"用户已连续学习 {days} 天，保持良好势头")

        if "level" in user_context:
            level = user_context["level"]
            context_info.append(f"用户当前等级: {level}")

        if "completion_rate" in user_context:
            rate = user_context["completion_rate"]
            if rate >= 80:
                context_info.append(f"今日目标完成率: {rate}%，非常棒")
            elif rate < 30:
                context_info.append(f"今日目标完成率: {rate}%，需要鼓励")

        if "total_goals" in user_context:
            context_info.append(f"今日设定目标数: {user_context['total_goals']}")

        if context_info:
            return f"""{base_prompt}

用户学习数据：
{chr(10).join('- ' + info for info in context_info)}

请基于这些数据提供个性化建议。"""

        return base_prompt


# Global instance
deepseek_client = DeepSeekClient()
