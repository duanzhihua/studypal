from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from aiosqlite import Connection
from datetime import datetime, timedelta
from core.database import get_db
from core.security import verify_password, get_password_hash, create_access_token, create_refresh_token, decode_token
from schemas.auth import UserRegister, UserLogin, TokenResponse, TokenRefresh, TokenLogout
from api.deps import get_current_user
from core.config import settings

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(user_data: UserRegister, db: Connection = Depends(get_db)):
    cursor = await db.execute(
        "SELECT id FROM users WHERE email = ?",
        (user_data.email,)
    )
    existing_user = await cursor.fetchone()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="邮箱已被注册"
        )

    hashed_password = get_password_hash(user_data.password)
    cursor = await db.execute(
        "INSERT INTO users (email, hashed_password) VALUES (?, ?)",
        (user_data.email, hashed_password)
    )
    await db.commit()
    user_id = cursor.lastrowid

    await db.execute(
        "INSERT INTO profiles (user_id, consecutive_days, level) VALUES (?, 0, 1)",
        (user_id,)
    )
    await db.commit()

    access_token = create_access_token(data={"sub": str(user_id)})
    refresh_token = create_refresh_token(data={"sub": str(user_id)})

    expires_at = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    await db.execute(
        "INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES (?, ?, ?)",
        (refresh_token, user_id, expires_at.isoformat())
    )
    await db.commit()

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token
    )


@router.post("/login", response_model=TokenResponse)
async def login(user_data: UserLogin, db: Connection = Depends(get_db)):
    cursor = await db.execute(
        "SELECT id, email, hashed_password FROM users WHERE email = ?",
        (user_data.email,)
    )
    user = await cursor.fetchone()

    if not user or not verify_password(user_data.password, user[2]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="邮箱或密码错误"
        )

    access_token = create_access_token(data={"sub": str(user[0])})
    refresh_token = create_refresh_token(data={"sub": str(user[0])})

    expires_at = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    await db.execute(
        "INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES (?, ?, ?)",
        (refresh_token, user[0], expires_at.isoformat())
    )
    await db.commit()

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token
    )


@router.post("/refresh", response_model=TokenResponse)
async def refresh(token_data: TokenRefresh, db: Connection = Depends(get_db)):
    payload = decode_token(token_data.refresh_token)

    if payload is None or payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token 无效"
        )

    cursor = await db.execute(
        "SELECT id, expires_at, revoked FROM refresh_tokens WHERE token = ?",
        (token_data.refresh_token,)
    )
    token_record = await cursor.fetchone()

    if not token_record:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token 无效"
        )

    if token_record[2]:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token 已撤销"
        )

    expires_at = datetime.fromisoformat(token_record[1])
    if datetime.utcnow() > expires_at:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token 已过期，请重新登录"
        )

    user_id = payload.get("sub")

    await db.execute(
        "UPDATE refresh_tokens SET revoked = 1 WHERE token = ?",
        (token_data.refresh_token,)
    )
    await db.commit()

    access_token = create_access_token(data={"sub": user_id})
    new_refresh_token = create_refresh_token(data={"sub": user_id})

    new_expires_at = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    await db.execute(
        "INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES (?, ?, ?)",
        (new_refresh_token, int(user_id), new_expires_at.isoformat())
    )
    await db.commit()

    return TokenResponse(
        access_token=access_token,
        refresh_token=new_refresh_token
    )


@router.post("/logout")
async def logout(token_data: TokenLogout, db: Connection = Depends(get_db)):
    await db.execute(
        "UPDATE refresh_tokens SET revoked = 1 WHERE token = ?",
        (token_data.refresh_token,)
    )
    await db.commit()

    return {"message": "登出成功"}
