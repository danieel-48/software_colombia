from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.membership import Membership


class MembershipRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_by_user(self, user_id: int) -> list[Membership]:
        stmt = select(Membership).where(Membership.user_id == user_id)
        return list(self.db.scalars(stmt).all())

    def get_by_user_and_workspace(self, user_id: int, workspace_id: int) -> Membership | None:
        stmt = select(Membership).where(
            Membership.user_id == user_id,
            Membership.workspace_id == workspace_id,
        )
        return self.db.scalar(stmt)
