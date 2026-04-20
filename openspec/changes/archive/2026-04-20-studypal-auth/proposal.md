## Why

StudyPal 需要后端用户认证系统来支持个性化学习体验、用户数据持久化和社交功能。当前纯前端架构无法存储用户账户信息，阻碍了核心学习功能的实现。

## What Changes

- 新增 FastAPI 后端服务，提供 REST API
- 实现 JWT 用户认证流程（注册、登录、token 刷新）
- 创建用户 Profile 系统（头像、连续学习天数、用户等级）
- 添加 SQLite 数据库用于数据持久化
- 新增前端 API 服务层（`services/api/`）
- 新增用户认证相关的 React 组件

## Capabilities

### New Capabilities
- `user-auth`: 用户注册、登录、JWT token 认证和刷新
- `user-profile`: 用户头像上传、连续学习天数追踪、用户等级系统

### Modified Capabilities
（无现有 spec 需要修改）

## Impact

**新增代码/模块：**
- `backend/` - FastAPI 应用目录
- `backend/api/` - API 路由模块
- `backend/models/` - SQLite 数据模型
- `backend/core/` - JWT 配置和安全工具
- `src/services/api/` - 前端 API 客户端
- `src/components/auth/` - 登录/注册 UI 组件
- `src/components/profile/` - 用户 Profile 组件

**新增依赖：**
- 后端：`fastapi`, `uvicorn`, `pydantic`, `python-jose`, `passlib`, `python-multipart`
- 前端：`axios` 或 `ky`（HTTP 客户端）

**部署变更：**
- 后端需要独立部署（可使用 Railway、Render 等平台）
- 前端现有 GitHub Pages 部署流程不变

## Out of Scope

- 后台管理系统
- 第三方登录（OAuth/GitHub）
- 邮件验证/密码重置
- 用户权限/角色系统
- 数据库迁移工具

## 回滚方案

此变更为新增功能，不涉及现有代码修改。如需回滚：
1. 删除 `backend/` 目录
2. 删除 `src/services/api/` 和相关认证组件
3. 移除前端新增依赖
4. 现有前端功能不受影响
