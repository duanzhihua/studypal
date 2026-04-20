from pydantic import BaseModel
from datetime import datetime


class RefreshTokenCreate(BaseModel):
    token: str
    user_id: int
    expires_at: datetime


class RefreshTokenResponse(BaseModel):
    id: int
    token: str
    user_id: int
    expires_at: str
    revoked: bool

    class Config:
        from_attributes = True
