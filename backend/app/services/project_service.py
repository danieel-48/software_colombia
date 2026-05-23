from sqlalchemy.orm import Session

from app.repositories.project_repository import ProjectRepository
from app.schemas.project import ProjectCreateRequest


class ProjectService:
    def __init__(self, db: Session) -> None:
        self.project_repository = ProjectRepository(db)

    def list_projects(self, *, workspace_id: int):
        return self.project_repository.list_by_workspace(workspace_id)

    def create_project(self, *, workspace_id: int, payload: ProjectCreateRequest):
        return self.project_repository.create(
            workspace_id=workspace_id,
            name=payload.name,
            description=payload.description,
        )
