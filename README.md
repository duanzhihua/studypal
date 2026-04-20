# StudyPal

全栈 AI 学习平台，支持用户认证、学习进度追踪和等级系统。

## 技术栈

### 前端
- React 19.2.4
- TypeScript 6.0.2
- Vite 8.0.4
- Tailwind CSS 4.2.2
- Axios

### 后端
- FastAPI 0.104.1
- SQLite
- JWT 认证
- Python 3.10+

## 快速开始

### 前端

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env

# 启动开发服务器
npm run dev
```

### 后端

```bash
# 进入后端目录
cd backend

# 创建虚拟环境
python -m venv venv

# 激活虚拟环境
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 安装依赖
pip install -r requirements.txt

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，设置 SECRET_KEY

# 启动服务器
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

访问 http://localhost:8000/docs 查看 API 文档。

## 环境变量

### 前端 (.env)
```bash
VITE_API_URL=http://localhost:8000
```

### 后端 (backend/.env)
```bash
SECRET_KEY=your-secret-key-min-32-chars
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
DATABASE_URL=sqlite:///./database.db
CORS_ORIGINS=["http://localhost:5173", "http://localhost:3000"]
```

## 功能特性

- 用户注册和登录
- JWT token 认证和自动刷新
- 用户 Profile 管理
- 头像上传
- 连续学习天数追踪
- 用户等级系统
- 暗色模式支持

## 部署

### 前端
前端可部署到 GitHub Pages、Netlify、Vercel 等静态托管平台。

### 后端
后端可部署到：
- Railway
- Render
- Fly.io
- 任何支持 Python 的云平台

## 许可证

MIT
