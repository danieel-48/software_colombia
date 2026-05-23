from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from app.api.dependencies.auth import get_session_user_email
from app.db.session import get_db
from app.schemas.auth import LoginRequest, LoginResponse, TokenRequest, TokenResponse
from app.services.auth_service import AuthService

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, response: Response, db: Session = Depends(get_db)) -> LoginResponse:
    service = AuthService(db)
    login_response, session_token = service.login(email=payload.email, password=payload.password)
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=60 * 60 * 2,
    )
    return login_response


@router.post("/token", response_model=TokenResponse)
def get_contextual_token(
    payload: TokenRequest,
    session_user_email: str = Depends(get_session_user_email),
    db: Session = Depends(get_db),
) -> TokenResponse:
    service = AuthService(db)
    token = service.issue_workspace_token(user_email=session_user_email, workspace_id=payload.workspace_id)
    return TokenResponse(access_token=token)
