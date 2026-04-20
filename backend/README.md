# StudyPal Backend API

FastAPI 后端服务，提供用户认证和 Profile 管理。

## 安装依赖

```bash
pip install -r requirements.txt
```

## 配置

复制 `.env` 文件并修改配置：

```bash
cp .env.example .env
```

## 运行

```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API 文档

启动后访问 http://localhost:8000/docs

## 环境变量

- `SECRET_KEY`: JWT 密钥（至少 32 字符）
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Access token 过期时间（默认 15 分钟）
- `REFRESH_TOKEN_EXPIRE_DAYS`: Refresh token 过期时间（默认 7 天）
- `DATABASE_URL`: SQLite 数据库路径
- `CORS_ORIGINS`: 允许的前端域名（JSON 数组格式）
