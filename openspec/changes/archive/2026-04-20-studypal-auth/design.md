## Context

当前 StudyPal 为纯前端品牌站，所有数据硬编码在组件内。为支持用户账户、学习进度追踪等核心功能，需要添加后端 API 服务。

**当前状态：**
- 无后端服务
- 无用户认证
- 无数据持久化
- 前端部署在 GitHub Pages

**技术约束：**
- 代码结构最简单
- 无需复杂配置
- 可直接运行
- 适合小型项目

## Goals / Non-Goals

**Goals:**
- 添加 FastAPI 后端服务，提供用户认证和 Profile API
- 实现安全的 JWT 认证流程
- 创建 SQLite 数据库存储用户数据
- 前端添加 API 客户端和认证 UI 组件

**Non-Goals:**
- 后台管理系统
- 第三方登录 (OAuth/GitHub)
- 邮件验证/密码重置
- 用户权限/角色系统
- 数据库迁移工具

## Decisions

### 1. 后端框架：FastAPI
**选择理由：**
- 原生异步支持，性能优秀
- 自动生成 OpenAPI 文档
- Pydantic 内置数据验证
- 类型提示友好，减少错误

**替代方案：** Flask（更简单但缺少自动文档）、Django（过于重量级）

### 2. 数据库：SQLite
**选择理由：**
- 无需独立数据库服务器
- 零配置部署
- 适合小型项目（< 1000 用户）
- 文件备份简单

**扩展路径：** 未来可迁移到 PostgreSQL/MySQL

### 3. 认证方案：JWT (Access + Refresh Token)
**选择理由：**
- 无状态，适合 REST API
- Access token 短期有效（15 分钟）减少泄露风险
- Refresh token 长期有效（7 天）提升用户体验
- Token rotation 增强安全性

**替代方案：** Session（需要状态存储，不适合无服务器部署）

### 4. 前端 HTTP 客户端：axios
**选择理由：**
- 拦截器自动附加 token
- 请求/响应错误处理统一
- 浏览器兼容性好

### 5. 文件存储：本地文件系统
**选择理由：**
- 最简单，无需外部服务
- 适合小型项目
- `backend/uploads/` 目录存储头像

**扩展路径：** 未来可迁移到 S3/OSS

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                        │
├─────────────────────────────────────────────────────────────────┤
│  src/components/auth/                                           │
│    ├── LoginForm.tsx              # 登录表单                     │
│    ├── RegisterForm.tsx           # 注册表单                     │
│    └── AuthGuard.tsx              # 路由守卫                     │
│  src/components/profile/                                         │
│    ├── ProfileCard.tsx            # Profile 卡片                 │
│    └── AvatarUpload.tsx           # 头像上传组件                 │
│  src/services/api/                                               │
│    ├── client.ts                  # axios 实例配置               │
│    ├── auth.ts                    # 认证 API                    │
│    └── profile.ts                 # Profile API                 │
│  src/hooks/                                                      │
│    └── useAuth.ts                 # 认证状态 hook                │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Backend (FastAPI)                          │
├─────────────────────────────────────────────────────────────────┤
│  backend/                                                        │
│    ├── main.py                    # FastAPI 应用入口             │
│    ├── api/                                                       │
│    │   ├── __init__.py                                            │
│    │   ├── deps.py                   # 依赖注入（get_current_user)│
│    │   └── routes/                                                │
│    │       ├── __init__.py                                        │
│    │       ├── auth.py                 # 认证路由                 │
│    │       └── users.py                # 用户路由                 │
│    ├── core/                                                       │
│    │   ├── __init__.py                                            │
│    │   ├── config.py                 # 配置（SECRET_KEY 等）      │
│    │   ├── security.py               # JWT 工具函数               │
│    │   └── database.py               # SQLite 连接                │
│    ├── models/                                                     │
│    │   ├── __init__.py                                            │
│    │   ├── user.py                   # User ORM 模型              │
│    │   └── profile.py                # Profile ORM 模型           │
│    ├── schemas/                                                    │
│    │   ├── __init__.py                                            │
│    │   ├── auth.py                   # 认证 Pydantic 模型         │
│    │   └── user.py                   # 用户 Pydantic 模型         │
│    ├── uploads/                    # 头像文件目录                │
│    └── database.db                 # SQLite 数据库文件            │
└─────────────────────────────────────────────────────────────────┘
```

## API Endpoints

### 认证 API (`/api/auth`)

| 方法 | 路径 | 描述 | 请求体 | 响应 |
|------|------|------|--------|------|
| POST | `/api/auth/register` | 用户注册 | `{"email": str, "password": str}` | `201: {"access_token": str, "refresh_token": str}` |
| POST | `/api/auth/login` | 用户登录 | `{"email": str, "password": str}` | `200: {"access_token": str, "refresh_token": str}` |
| POST | `/api/auth/refresh` | 刷新 token | `{"refresh_token": str}` | `200: {"access_token": str, "refresh_token": str}` |
| POST | `/api/auth/logout` | 用户登出 | `{"refresh_token": str}` | `200: {"message": "登出成功"}` |

### 用户 API (`/api/users`)

| 方法 | 路径 | 描述 | 请求头 | 响应 |
|------|------|------|--------|------|
| GET | `/api/users/me` | 获取当前用户 | `Authorization: Bearer <token>` | `200: {"id": int, "email": str}` |
| GET | `/api/users/me/profile` | 获取 Profile | `Authorization: Bearer <token>` | `200: {"avatar_url": str, "consecutive_days": int, "level": int}` |
| PUT | `/api/users/me/profile` | 更新 Profile | `Authorization: Bearer <token>` | `200: Profile 对象` |
| POST | `/api/users/me/avatar` | 上传头像 | `Authorization: Bearer <token>` + multipart | `200: {"avatar_url": str}` |
| POST | `/api/users/me/study` | 记录学习活动 | `Authorization: Bearer <token>` | `200: {"consecutive_days": int, "level": int}` |

### 错误响应格式

```json
{
  "detail": "错误信息描述"
}
```

HTTP 状态码：
- `200` - 成功
- `201` - 创建成功
- `400` - 请求错误
- `401` - 未认证
- `409` - 资源冲突（邮箱已存在）
- `413` - 请求体过大
- `422` - 验证错误

## Database Schema

### `users` 表

| 字段 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY | 用户 ID |
| email | VARCHAR | UNIQUE, NOT NULL | 邮箱 |
| hashed_password | VARCHAR | NOT NULL | bcrypt 密码哈希 |
| created_at | TIMESTAMP | DEFAULT NOW() | 创建时间 |

### `profiles` 表

| 字段 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY | Profile ID |
| user_id | INTEGER | FOREIGN KEY → users.id, UNIQUE | 关联用户 |
| avatar_url | VARCHAR | NULL | 头像 URL |
| consecutive_days | INTEGER | DEFAULT 0 | 连续学习天数 |
| level | INTEGER | DEFAULT 1 | 用户等级 (1-4) |
| last_study_date | DATE | NULL | 最后学习日期 |

### `refresh_tokens` 表

| 字段 | 类型 | 约束 | 描述 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY | Token ID |
| token | VARCHAR | UNIQUE, NOT NULL | Refresh token |
| user_id | INTEGER | FOREIGN KEY → users.id | 关联用户 |
| expires_at | TIMESTAMP | NOT NULL | 过期时间 |
| revoked | BOOLEAN | DEFAULT FALSE | 是否已撤销 |

## Frontend Component Hierarchy

```
App
└── AuthProvider (Context)
    ├── ThemeToggle (复用现有组件)
    ├── Navigation (复用现有组件)
    │   └── LoginButton / UserMenu
    ├── HomePage (复用现有组件)
    ├── ProjectsSection (复用现有组件)
    ├── AboutSection (复用现有组件)
    └── (新增)
        ├── LoginPage
        │   └── LoginForm
        ├── RegisterPage
        │   └── RegisterForm
        └── ProfilePage
            └── ProfileCard
                ├── AvatarDisplay
                └── LevelBadge
```

## Security Considerations

1. **密码存储**：bcrypt work factor = 10
2. **JWT 密钥**：使用环境变量 `SECRET_KEY`，至少 32 字节随机字符串
3. **CORS**：仅允许前端域名
4. **文件上传**：
   - 限制文件类型（JPG/PNG）
   - 限制文件大小（2MB）
   - 文件名随机化（UUID）防止路径遍历
5. **Token 过期**：
   - Access token: 15 分钟
   - Refresh token: 7 天

## Configuration

### 环境变量 (`backend/.env`)

```bash
SECRET_KEY=your-secret-key-min-32-chars
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
DATABASE_URL=sqlite:///./database.db
CORS_ORIGINS=["http://localhost:5173", "https://yourdomain.com"]
```

### 前端配置 (`src/config/api.ts`)

```typescript
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| SQLite 并发限制 | 小型项目影响小，未来可迁移 PostgreSQL |
| 本地文件存储无备份 | 定期备份 `uploads/` 目录 |
| JWT 密钥泄露 | 使用环境变量，不提交到代码库 |
| Refresh token 被窃取 | Token rotation 策略，旧 token 立即失效 |
| 无邮件验证 | MVP 阶段可接受，未来添加 |

## Migration Plan

### 部署步骤

1. **后端部署**（推荐平台：Railway, Render, Fly.io）
   - 设置环境变量
   - 运行 `uvicorn main:app --host 0.0.0.0`
   - 配置 CORS 允许前端域名

2. **前端部署**（GitHub Pages，保持不变）
   - 设置 `VITE_API_URL` 环境变量
   - 构建并部署

3. **数据库初始化**
   - 首次运行自动创建表结构

### Rollback 方案

此变更为新增功能，不修改现有代码：
1. 删除 `backend/` 目录
2. 删除 `src/services/api/` 和认证相关组件
3. 移除前端新增依赖
4. 现有前端功能不受影响
