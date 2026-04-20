from pydantic import BaseModel
from typing import Optional


class ProfileBase(BaseModel):
    avatar_url: Optional[str] = None
    consecutive_days: int = 0
    level: int = 1


class ProfileResponse(ProfileBase):
    id: int
    user_id: int
    last_study_date: Optional[str] = None

    class Config:
        from_attributes = True


class ProfileUpdate(BaseModel):
    avatar_url: Optional[str] = None
