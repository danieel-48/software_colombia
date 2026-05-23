from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.dependencies.auth import get_auth_context, require_roles
from app.db.session import get_db
from app.schemas.context import AuthContext
from app.schemas.project import ProjectCreateRequest, ProjectResponse
from app.services.project_service import ProjectService

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[ProjectResponse])
def list_projects(
    auth_context: AuthContext = Depends(get_auth_context),
    db: Session = Depends(get_db),
) -> list[ProjectResponse]:
    service = ProjectService(db)
    projects = service.list_projects(workspace_id=auth_context.workspace_id)
    return [
        ProjectResponse(
            id=project.id,
            workspace_id=project.workspace_id,
            name=project.name,
            description=project.description,
            created_at=project.created_at,
        )
        for project in projects
    ]


@router.post("", response_model=ProjectResponse)
def create_project(
    payload: ProjectCreateRequest,
    auth_context: AuthContext = Depends(require_roles("ADMIN", "EDITOR")),
    db: Session = Depends(get_db),
) -> ProjectResponse:
    service = ProjectService(db)
    project = service.create_project(workspace_id=auth_context.workspace_id, payload=payload)
    return ProjectResponse(
        id=project.id,
        workspace_id=project.workspace_id,
        name=project.name,
        description=project.description,
        created_at=project.created_at,
    )
