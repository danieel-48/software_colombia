from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.project import Project


class ProjectRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_by_workspace(self, workspace_id: int) -> list[Project]:
        stmt = select(Project).where(Project.workspace_id == workspace_id).order_by(Project.created_at.desc())
        return list(self.db.scalars(stmt).all())

    def create(self, *, workspace_id: int, name: str, description: str | None) -> Project:
        project = Project(workspace_id=workspace_id, name=name, description=description)
        self.db.add(project)
        self.db.commit()
        self.db.refresh(project)
        return project
