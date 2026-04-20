# Proposal: AI Chat

## Why

当前 StudyPal 学习应用缺乏智能化的学习辅助功能。用户在设定目标、追踪进度时，无法获得个性化的学习建议和即时反馈。AI 学习助手能够基于用户的学习数据（学习时长、连续天数、完成进度等）提供定制化建议，帮助用户提升学习效率和体验。

## What Changes

- **新增 AI 对话界面**：消息气泡式 ChatUI，支持用户与 AI 助手实时对话
- **接入 DeepSeek API**：集成 DeepSeek 大语言模型，提供智能回复能力
- **对话历史存储**：将用户与 AI 的对话记录持久化到后端数据库
- **个性化回复**：AI 基于用户的学习数据（目标完成情况、学习统计、连续天数等）生成个性化建议
- **后端流式响应**：支持 Server-Sent Events (SSE) 流式输出 AI 回复
- **前端优化**：自动滚动到最新消息、Markdown 渲染支持

## Capabilities

### New Capabilities
- `ai-chat`: AI 学习助手对话功能，包括聊天界面、消息存储、流式响应
- `ai-integration`: DeepSeek API 集成，包括认证、请求处理、错误处理
- `personalized-suggestions`: 基于用户学习数据的个性化建议生成

### Modified Capabilities
（无现有功能的需求级别变更）

## Impact

**前端代码**：
- 新增 AIChat 组件（对话界面、消息列表、输入框）
- 新增 API 客户端方法（发送消息、获取历史、流式响应）
- 侧边栏导航新增"AI 助手"入口

**后端代码**：
- 新增 `/api/chat` 路由（创建对话、发送消息、流式响应）
- 新增 `conversations` 和 `messages` 数据库表
- 新增 DeepSeek API 客户端（流式请求处理）
- 新增用户数据聚合服务（为 AI 提供上下文）

**外部依赖**：
- DeepSeek API：使用提供的 API key
- 前端可能需要 Markdown 渲染库（如 `react-markdown`）

**安全考虑**：
- DeepSeek API key 需要安全存储（环境变量，不暴露到前端）
- 对话数据需要用户隔离（只能查看自己的对话记录）
