# Design: AI Chat

## Context

**当前系统状态**：
- 前端：React + TypeScript + Vite，使用 Tailwind CSS，已有路由保护、认证系统
- 后端：FastAPI + SQLite，已实现用户认证、Profile 管理、每日目标等功能
- 数据库：SQLite，已有 `users`、`profiles`、`goals` 表
- 认证：基于 JWT 的 token 认证，access token + refresh token 机制

**技术约束**：
- 后端运行在 `localhost:8000`，前端在 `localhost:5174`
- DeepSeek API key: `sk-d16a1548fc5e426482246b2bdce43e2b`
- 需要支持流式响应以提升用户体验

## Goals / Non-Goals

**Goals:**
- 实现消息气泡式 ChatUI，支持用户与 AI 助手实时对话
- 集成 DeepSeek API，提供智能回复能力
- 持久化对话历史到数据库
- AI 回复基于用户学习数据（目标、统计、连续天数等）提供个性化建议
- 后端支持 SSE 流式响应
- 前端自动滚动 + Markdown 渲染

**Non-Goals (Out-of-Scope):**
- 语音输入
- 文件上传（图片、文档等）
- 模型切换（只使用 DeepSeek）
- 多轮对话的上下文管理优化（可后续迭代）
- 对话分享/导出功能

## Decisions

### 1. 前端架构：React 组件 + EventSource

**决策**：使用原生 EventSource API 接收 SSE 流，不使用第三方 SSE 库

**理由**：
- EventSource 是浏览器原生 API，无需额外依赖
- 自动重连机制内置
- 与 React 状态管理兼容性好

**备选方案**：使用 `@microsoft/fetch-event-source` 或 `event-source-polyfill`
- 不采用原因：增加依赖，原生 API 足够使用

### 2. 后端流式响应：FastAPI StreamingResponse

**决策**：使用 FastAPI 的 `StreamingResponse` + Python `async generator` 实现 SSE

**理由**：
- FastAPI 原生支持流式响应
- 异步生成器模式简洁易维护
- 与 DeepSeek SDK 的流式响应天然匹配

**实现方式**：
```python
async def stream_chat_response(messages: list, user_context: dict):
    async for chunk in deepseek_client.chat_stream(messages, user_context):
        yield f"data: {json.dumps(chunk)}\n\n"
```

### 3. 数据模型：两张表（Conversations + Messages）

**决策**：使用两张表分别存储对话和消息

**Schema**：
```sql
CREATE TABLE conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversation_id INTEGER NOT NULL,
    role TEXT NOT NULL, -- 'user' or 'assistant'
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversation_id) REFERENCES conversations(id)
);
```

**理由**：
- 支持多对话管理（可扩展功能）
- 消息独立存储，便于查询和分页
- 符合关系型数据库设计规范

**备选方案**：单表存储（conversation_id + messages JSON）
- 不采用原因：查询复杂、难以分页、不利于数据分析

### 4. AI 上下文注入：后端聚合用户数据

**决策**：在后端构建 AI 请求时，实时聚合用户学习数据作为系统提示词

**实现**：
```python
def build_user_context(user_id: int) -> dict:
    profile = get_user_profile(user_id)
    goals = get_user_goals(user_id)
    stats = get_user_stats(user_id)
    return {
        "consecutive_days": profile.consecutive_days,
        "level": profile.level,
        "today_goals": sum(1 for g in goals if g.completed),
        "total_goals": len(goals),
        ...
    }
```

**理由**：
- 数据实时准确
- 不依赖前端传递（安全）
- 便于统一管理 prompt 模板

**备选方案**：前端传递用户数据
- 不采用原因：安全性低、数据可能过时

### 5. DeepSeek API 集成：官方 Python SDK

**决策**：使用 DeepSeek 官方 Python SDK（如有）或通用 HTTP 客户端

**实现**：使用 `httpx.AsyncClient` 进行流式请求

**理由**：
- DeepSeek API 兼容 OpenAI API 格式
- 异步 HTTP 客户端性能好
- 便于添加重试、超时等机制

### 6. 前端 Markdown 渲染：react-markdown

**决策**：使用 `react-markdown` 库渲染 AI 回复

**理由**：
- 轻量级、无安全漏洞（相比 `dangerouslySetInnerHTML`）
- 支持代码高亮（配合 `remark-gfm`、`react-syntax-highlighter`）
- 社区活跃、维护良好

### 7. 错误处理：前端超时 + 后端降级

**决策**：
- 前端：30 秒超时，超时后显示错误提示
- 后端：API 失败时返回友好错误消息，不泄露敏感信息

## Risks / Trade-offs

### 风险 1：DeepSeek API 限流/配额耗尽
**影响**：用户无法获得 AI 回复
**缓解措施**：
- 后端实现请求队列和限流
- 显示友好错误提示："AI 助手暂时不可用，请稍后再试"
- 监控 API 使用量，提前预警

### 风险 2：流式响应中断（网络、服务器错误）
**影响**：消息不完整，用户体验差
**缓解措施**：
- 前端检测连接中断，显示"重新生成"按钮
- 后端日志记录异常，便于排查
- 考虑添加"继续生成"功能（后续迭代）

### 风险 3：对话数据量增长过快
**影响**：数据库性能下降
**缓解措施**：
- 为 messages 表添加索引（conversation_id, created_at）
- 实现对话分页加载（最近 50 条）
- 定期归档旧对话（可选功能）

### 风险 4：AI 回复质量不稳定
**影响**：用户体验不佳，建议不实用
**缓解措施**：
- 精心设计系统提示词（System Prompt）
- 添加反馈机制（点赞/点踩），用于优化 prompt
- 监控常见问题，迭代优化

### 权衡 1：实时性 vs 数据一致性
- **选择**：优先实时性（流式响应），消息异步保存
- **代价**：理论上可能丢失消息（概率低）
- **可接受**：用户可重新输入，体验影响较小

### 权衡 2：功能丰富度 vs 开发速度
- **选择**：MVP 优先，实现核心对话功能
- **代价**：暂不支持多对话切换、导出等高级功能
- **可接受**：可后续迭代，不影响核心体验

## Migration Plan

### 阶段 1：数据库迁移（5 分钟）
```bash
# 运行数据库迁移脚本
python -m backend.migrations.create_ai_chat_tables
```

### 阶段 2：后端开发（按顺序）
1. 创建 `api/routes/chat.py` - 路由定义
2. 创建 `services/deepseek_client.py` - DeepSeek API 客户端
3. 创建 `services/user_context.py` - 用户数据聚合
4. 更新 `main.py` - 注册新路由

### 阶段 3：前端开发（按顺序）
1. 创建 `src/components/AIChat.tsx` - 对话界面主组件
2. 创建 `src/components/ChatMessage.tsx` - 消息气泡组件
3. 创建 `src/services/api/chat.ts` - API 客户端
4. 更新 `src/components/SidebarNavigation.tsx` - 添加入口

### 阶段 4：测试和部署
1. 单元测试：DeepSeek 客户端、用户数据聚合
2. 集成测试：端到端对话流程
3. 部署：重启后端服务，前端重新构建

### 回滚策略
- 数据库：删除 `conversations`、`messages` 表（不影响现有功能）
- 后端：移除 `/api/chat` 路由注册
- 前端：移除侧边栏入口和路由

## Open Questions

1. **Q**: 是否需要对话标题自动生成？
   - **A**: MVP 阶段使用固定标题"AI 助手"，后续迭代可基于前 3 条消息生成摘要

2. **Q**: 对话历史是否需要分页？
   - **A**: MVP 阶段加载最近 50 条消息，后续根据实际使用量调整

3. **Q**: 是否需要支持多对话？
   - **A**: 数据库设计支持，但 MVP 界面只显示单一对话入口，后续迭代添加多对话切换

4. **Q**: DeepSeek API 超时设置多少合适？
   - **A**: 建议后端 60 秒，前端 30 秒（留 30 秒缓冲用于错误处理）
