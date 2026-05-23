from datetime import datetime

from pydantic import BaseModel, Field


class ProjectResponse(BaseModel):
    id: int
    workspace_id: int
    name: str
    description: str | None
    created_at: datetime


class ProjectCreateRequest(BaseModel):
    name: str = Field(min_length=2, max_length=255)
    description: str | None = Field(default=None, max_length=2000)
