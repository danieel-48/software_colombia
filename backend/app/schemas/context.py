from dataclasses import dataclass


@dataclass
class AuthContext:
    workspace_id: int
    role: str
