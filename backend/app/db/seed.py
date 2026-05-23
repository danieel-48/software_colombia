from sqlalchemy import text

from app.db.session import SessionLocal


def run_seed() -> None:
    with open("seed.sql", "r", encoding="utf-8") as file:
        raw_sql = file.read()

    statements = [statement.strip() for statement in raw_sql.split(";") if statement.strip()]

    with SessionLocal() as session:
        for statement in statements:
            session.execute(text(statement))
        session.commit()


if __name__ == "__main__":
    run_seed()
