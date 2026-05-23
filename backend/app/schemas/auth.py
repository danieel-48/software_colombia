from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginUserResponse(BaseModel):
    id: int
    email: EmailStr


class WorkspaceRoleResponse(BaseModel):
    id: int
    name: str
    role: str


class LoginResponse(BaseModel):
    user: LoginUserResponse
    workspaces: list[WorkspaceRoleResponse]


class TokenRequest(BaseModel):
    workspace_id: int


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
