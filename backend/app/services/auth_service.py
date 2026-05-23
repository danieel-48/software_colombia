from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import create_contextual_access_token, create_login_session_token, verify_password
from app.repositories.membership_repository import MembershipRepository
from app.repositories.user_repository import UserRepository
from app.schemas.auth import LoginResponse, LoginUserResponse, WorkspaceRoleResponse


class AuthService:
    def __init__(self, db: Session) -> None:
        self.user_repository = UserRepository(db)
        self.membership_repository = MembershipRepository(db)

    def login(self, *, email: str, password: str) -> tuple[LoginResponse, str]:
        user = self.user_repository.get_by_email(email)
        if user is None or not verify_password(password, user.password):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

        memberships = self.membership_repository.list_by_user(user.id)
        workspaces = [
            WorkspaceRoleResponse(
                id=membership.workspace.id,
                name=membership.workspace.name,
                role=membership.role,
            )
            for membership in memberships
        ]

        login_response = LoginResponse(user=LoginUserResponse(id=user.id, email=user.email), workspaces=workspaces)
        session_token = create_login_session_token(user_email=user.email)
        return login_response, session_token

    def issue_workspace_token(self, *, user_email: str, workspace_id: int) -> str:
        user = self.user_repository.get_by_email(user_email)
        if user is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session")

        membership = self.membership_repository.get_by_user_and_workspace(user.id, workspace_id)
        if membership is None:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No access to this workspace")

        return create_contextual_access_token(
            workspace_id=workspace_id,
            role=str(membership.role),
        )
