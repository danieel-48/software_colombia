#!/bin/sh
set -e

host="${POSTGRES_HOST:-postgres}"
port="${POSTGRES_PORT:-5432}"

echo "Waiting for postgres at ${host}:${port}..."
while ! nc -z "$host" "$port"; do
  sleep 1
done

echo "Running Alembic migrations..."
alembic upgrade head

echo "Applying seed data..."
python -m app.db.seed

echo "Starting FastAPI server..."
uvicorn app.main:app --host 0.0.0.0 --port 8000
