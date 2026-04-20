## 1. Backend Setup

- [x] 1.1 创建 `backend/` 目录结构
- [x] 1.2 创建 Python 虚拟环境 (`python -m venv venv`)
- [x] 1.3 安装后端依赖 (`fastapi`, `uvicorn`, `pydantic`, `python-jose[cryptography]`, `passlib[bcrypt]`, `python-multipart`, `aiosqlite`)
- [x] 1.4 创建 `backend/core/config.py` 配置模块（SECRET_KEY, token 过期时间, CORS 配置）
- [x] 1.5 创建 `backend/core/database.py` SQLite 连接模块
- [x] 1.6 创建 `backend/core/security.py` JWT 工具函数（创建/验证 token, 哈希密码）
- [x] 1.7 创建 `backend/.env` 环境变量文件模板
- [x] 1.8 创建 `backend/.gitignore` 排除 `venv/`, `.env`, `*.db`, `uploads/`

**验证**: 运行 `python -c "from backend.core.config import settings; print(settings.SECRET_KEY)"` 无报错

---

## 2. Backend Database Models

- [x] 2.1 创建 `backend/models/user.py` User ORM 模型
- [x] 2.2 创建 `backend/models/profile.py` Profile ORM 模型
- [x] 2.3 创建 `backend/models/refresh_token.py` RefreshToken ORM 模型
- [x] 2.4 创建 `backend/models/__init__.py` 导出所有模型
- [x] 2.5 创建数据库初始化函数（自动建表）

**验证**: 运行后端应用，确认 `database.db` 文件创建成功

---

## 3. Backend Schemas (Pydantic)

- [x] 3.1 创建 `backend/schemas/auth.py` 认证相关 schema（UserRegister, UserLogin, TokenResponse, TokenRefresh）
- [x] 3.2 创建 `backend/schemas/user.py` 用户相关 schema（UserResponse, ProfileResponse, ProfileUpdate）
- [x] 3.3 创建 `backend/schemas/__init__.py` 导出所有 schema

**验证**: 导入 schema 无报错，`pydantic` 验证测试通过

---

## 4. Backend API Dependencies

- [x] 4.1 创建 `backend/api/deps.py` 依赖注入模块（`get_db`, `get_current_user`）
- [x] 4.2 实现 JWT token 验证逻辑（从 Authorization header 提取 token）
- [x] 4.3 实现用户认证依赖（返回当前登录用户）

**验证**: 使用无效 token 调用受保护端点返回 401

---

## 5. Backend Auth Routes

- [x] 5.1 创建 `backend/api/routes/auth.py` 路由模块
- [x] 5.2 实现 POST `/api/auth/register` 用户注册端点
- [x] 5.3 实现 POST `/api/auth/login` 用户登录端点
- [x] 5.4 实现 POST `/api/auth/refresh` token 刷新端点
- [x] 5.5 实现 POST `/api/auth/logout` 登出端点（撤销 refresh token）
- [x] 5.6 添加邮箱唯一性验证
- [x] 5.7 添加密码强度验证（≥8 位）

**验证**: 使用 Postman/curl 测试所有认证端点

---

## 6. Backend User Routes

- [x] 6.1 创建 `backend/api/routes/users.py` 路由模块
- [x] 6.2 实现 GET `/api/users/me` 获取当前用户信息
- [x] 6.3 实现 GET `/api/users/me/profile` 获取用户 Profile
- [x] 6.4 实现 PUT `/api/users/me/profile` 更新 Profile
- [x] 6.5 实现 POST `/api/users/me/avatar` 头像上传端点
- [x] 6.6 实现 POST `/api/users/me/study` 记录学习活动端点
- [x] 6.7 实现连续学习天数逻辑（跨天检测）
- [x] 6.8 实现用户等级计算（1-7 天→Level 1, 8-30→Level 2, 31-100→Level 3, 100+→Level 4）
- [x] 6.9 实现文件上传验证（JPG/PNG, ≤2MB）
- [x] 6.10 创建 `backend/uploads/` 目录

**验证**: 测试所有用户端点，确认文件上传、连续天数、等级计算正确

---

## 7. Backend Main Application

- [x] 7.1 创建 `backend/main.py` FastAPI 应用入口
- [x] 7.2 注册所有路由
- [x] 7.3 配置 CORS 中间件
- [x] 7.4 添加全局异常处理
- [x] 7.5 创建 `requirements.txt` 依赖清单
- [x] 7.6 创建 `README.md` 后端运行说明

**验证**: 运行 `uvicorn main:app --reload`，访问 `http://localhost:8000/docs` 查看 API 文档

---

## 8. Frontend API Client Setup

- [x] 8.1 安装前端依赖 (`axios`)
- [x] 8.2 创建 `src/config/api.ts` API 配置（API_BASE_URL）
- [x] 8.3 创建 `src/services/api/client.ts` axios 实例配置
- [x] 8.4 实现请求拦截器（自动附加 Authorization header）
- [x] 8.5 实现响应拦截器（统一处理 401 错误，自动刷新 token）
- [x] 8.6 添加环境变量 `VITE_API_URL` 到 `.env.example`

**验证**: axios 实例配置正确，拦截器正常工作

---

## 9. Frontend Auth API

- [x] 9.1 创建 `src/services/api/auth.ts` 认证 API 客户端
- [x] 9.2 实现 `register()` 函数
- [x] 9.3 实现 `login()` 函数
- [x] 9.4 实现 `refreshToken()` 函数
- [x] 9.5 实现 `logout()` 函数

**验证**: API 调用返回正确数据类型

---

## 10. Frontend Profile API

- [x] 10.1 创建 `src/services/api/profile.ts` Profile API 客户端
- [x] 10.2 实现 `getProfile()` 函数
- [x] 10.3 实现 `updateProfile()` 函数
- [x] 10.4 实现 `uploadAvatar()` 函数
- [x] 10.5 实现 `recordStudy()` 函数

**验证**: API 调用返回正确数据类型

---

## 11. Frontend Auth State Management

- [x] 11.1 创建 `src/contexts/AuthContext.tsx` 认证上下文
- [x] 11.2 实现 `AuthProvider` 组件（管理 token, 用户信息）
- [x] 11.3 实现 `useAuth()` hook
- [x] 11.4 实现 token 自动刷新逻辑（使用 axios 拦截器）
- [x] 11.5 实现 localStorage 持久化（access_token, refresh_token）

**验证**: 登录后刷新页面，用户状态保持

---

## 12. Frontend Auth Components

- [x] 12.1 创建 `src/components/auth/LoginForm.tsx` 登录表单组件
- [x] 12.2 创建 `src/components/auth/RegisterForm.tsx` 注册表单组件
- [x] 12.3 实现表单验证（邮箱格式、密码长度）
- [x] 12.4 实现错误信息显示
- [x] 12.5 实现加载状态
- [x] 12.6 使用 Tailwind CSS 样式（保持暗色模式支持）

**验证**: 表单提交成功/失败均有正确反馈

---

## 13. Frontend Profile Components

- [x] 13.1 创建 `src/components/profile/ProfileCard.tsx` Profile 卡片组件
- [x] 13.2 创建 `src/components/profile/AvatarUpload.tsx` 头像上传组件
- [x] 13.3 创建 `src/components/profile/LevelBadge.tsx` 等级徽章组件
- [x] 13.4 实现连续学习天数显示
- [x] 13.5 实现用户等级显示（带进度条）
- [x] 13.6 使用 Tailwind CSS 样式（复用现有卡片布局）

**验证**: Profile 信息正确显示，头像上传成功

---

## 14. Frontend Integration

- [x] 14.1 在 `App.tsx` 中添加 `AuthProvider` 包裹
- [x] 14.2 创建 `src/pages/LoginPage.tsx` 登录页面
- [x] 14.3 创建 `src/pages/RegisterPage.tsx` 注册页面
- [x] 14.4 创建 `src/pages/ProfilePage.tsx` Profile 页面
- [x] 14.5 在导航栏添加登录/登出按钮（未登录显示登录，已登录显示用户菜单）
- [x] 14.6 添加路由保护（Profile 页面需要登录）

**验证**: 完整用户流程可用（注册→登录→访问 Profile→登出）

---

## 15. Testing & Validation

- [ ] 15.1 测试用户注册完整流程
- [ ] 15.2 测试用户登录完整流程
- [ ] 15.3 测试 token 自动刷新（access token 过期后自动刷新）
- [ ] 15.4 测试登出功能（refresh token 被撤销）
- [ ] 15.5 测试头像上传（JPG/PNG, ≤2MB）
- [ ] 15.6 测试连续学习天数追踪（跨天重置）
- [ ] 15.7 测试用户等级计算（阈值正确）
- [ ] 15.8 测试错误场景（错误密码、邮箱已存在、文件过大等）
- [ ] 15.9 测试暗色模式下所有新组件样式
- [ ] 15.10 测试响应式布局（移动端适配）

**验证**: 所有场景测试通过，无控制台错误

---

## 16. Documentation

- [x] 16.1 更新项目根 README.md 添加后端运行说明
- [x] 16.2 更新 .gitignore 排除后端生成文件
- [x] 16.3 添加 API 端点文档到项目文档
- [x] 16.4 创建环境变量配置说明

**验证**: 文档完整，新开发者可按文档运行项目

---

## 17. Deployment Preparation

- [x] 17.1 配置生产环境变量清单
- [x] 17.2 创建后端部署配置（可选：Railway/Render/Fly.io）
- [x] 17.3 更新前端环境变量（VITE_API_URL）
- [x] 17.4 测试前后端联调（本地 + 生产域名）

**验证**: 前后端分离部署正常工作
