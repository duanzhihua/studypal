from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.responses import JSONResponse
from aiosqlite import Connection
from datetime import datetime, date
from typing import Optional
import uuid
import os
from core.database import get_db
from schemas.user import UserResponse, ProfileResponse, ProfileUpdate, StudyActivityResponse, AvatarUploadResponse
from api.deps import get_current_user

router = APIRouter(prefix="/api/users", tags=["users"])

UPLOAD_DIR = "uploads"
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
MAX_FILE_SIZE = 2 * 1024 * 1024


def calculate_level(consecutive_days: int) -> int:
    if consecutive_days >= 100:
        return 4
    elif consecutive_days >= 31:
        return 3
    elif consecutive_days >= 8:
        return 2
    else:
        return 1


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    return UserResponse(id=current_user["id"], email=current_user["email"])


@router.get("/me/profile", response_model=ProfileResponse)
async def get_profile(
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    cursor = await db.execute(
        "SELECT id, user_id, avatar_url, consecutive_days, level, last_study_date FROM profiles WHERE user_id = ?",
        (current_user["id"],)
    )
    profile = await cursor.fetchone()

    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile 不存在"
        )

    return ProfileResponse(
        id=profile[0],
        user_id=profile[1],
        avatar_url=profile[2],
        consecutive_days=profile[3],
        level=profile[4],
        last_study_date=profile[5]
    )


@router.put("/me/profile", response_model=ProfileResponse)
async def update_profile(
    profile_update: ProfileUpdate,
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    update_fields = []
    update_values = []

    if profile_update.avatar_url is not None:
        update_fields.append("avatar_url = ?")
        update_values.append(profile_update.avatar_url)

    if update_fields:
        update_values.append(current_user["id"])
        await db.execute(
            f"UPDATE profiles SET {', '.join(update_fields)} WHERE user_id = ?",
            update_values
        )
        await db.commit()

    cursor = await db.execute(
        "SELECT id, user_id, avatar_url, consecutive_days, level, last_study_date FROM profiles WHERE user_id = ?",
        (current_user["id"],)
    )
    profile = await cursor.fetchone()

    return ProfileResponse(
        id=profile[0],
        user_id=profile[1],
        avatar_url=profile[2],
        consecutive_days=profile[3],
        level=profile[4],
        last_study_date=profile[5]
    )


@router.post("/me/avatar", response_model=AvatarUploadResponse)
async def upload_avatar(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="文件名不能为空"
        )

    file_ext = os.path.splitext(file.filename)[1].lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="仅支持 JPG 和 PNG 格式"
        )

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="图片大小不能超过 2MB"
        )

    os.makedirs(UPLOAD_DIR, exist_ok=True)
    filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as f:
        f.write(contents)

    avatar_url = f"/uploads/{filename}"

    await db.execute(
        "UPDATE profiles SET avatar_url = ? WHERE user_id = ?",
        (avatar_url, current_user["id"])
    )
    await db.commit()

    return AvatarUploadResponse(avatar_url=avatar_url)


@router.post("/me/study", response_model=StudyActivityResponse)
async def record_study(
    current_user: dict = Depends(get_current_user),
    db: Connection = Depends(get_db)
):
    today = date.today().isoformat()

    cursor = await db.execute(
        "SELECT consecutive_days, last_study_date FROM profiles WHERE user_id = ?",
        (current_user["id"],)
    )
    result = await cursor.fetchone()

    consecutive_days = result[0] if result else 0
    last_study_date = result[1] if result and result[1] else None

    if last_study_date:
        last_date = date.fromisoformat(last_study_date)
        days_diff = (today_date := date.today()) - last_date

        if days_diff.days == 1:
            consecutive_days += 1
        elif days_diff.days > 1:
            consecutive_days = 1
    else:
        consecutive_days = 1

    level = calculate_level(consecutive_days)

    await db.execute(
        "UPDATE profiles SET consecutive_days = ?, level = ?, last_study_date = ? WHERE user_id = ?",
        (consecutive_days, level, today, current_user["id"])
    )
    await db.commit()

    return StudyActivityResponse(
        consecutive_days=consecutive_days,
        level=level
    )
