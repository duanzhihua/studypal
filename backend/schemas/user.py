from pydantic import BaseModel
from typing import Optional


class UserResponse(BaseModel):
    id: int
    email: str

    class Config:
        from_attributes = True


class ProfileResponse(BaseModel):
    id: int
    user_id: int
    avatar_url: Optional[str] = None
    consecutive_days: int
    level: int
    last_study_date: Optional[str] = None

    class Config:
        from_attributes = True


class ProfileUpdate(BaseModel):
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True


class StudyActivityResponse(BaseModel):
    consecutive_days: int
    level: int


class AvatarUploadResponse(BaseModel):
    avatar_url: str
