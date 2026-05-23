# Project SaaS MVP - Multi Workspace RBAC

Prueba tecnica full stack construida como monolito modular limpio.

## Resumen

MVP de un SaaS de gestion de proyectos con control de acceso contextual por workspace.

- Un usuario puede pertenecer a multiples workspaces.
- El rol cambia segun el workspace activo.
- El JWT final es contextual e incluye `workspace_id` y `role`.

## Stack Tecnologico

### Backend
- Python 3.12
- FastAPI
- SQLAlchemy 2.0
- PostgreSQL
- Alembic
- JWT (python-jose)

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Zustand

### Infraestructura
- Docker
- Docker Compose

## Arquitectura

### Backend

```text
backend/
├── alembic/
│   ├── env.py
│   └── versions/
├── app/
│   ├── api/
│   │   ├── dependencies/
│   │   └── routers/
│   ├── core/
│   ├── db/
│   ├── models/
│   ├── repositories/
│   ├── schemas/
│   ├── services/
│   └── main.py
├── seed.sql
├── Dockerfile
└── requirements.txt
```

Capas:
- Routers: transporte HTTP.
- Services: reglas de negocio.
- Repositories: acceso a datos.
- Models: entidades SQLAlchemy.
- Schemas: DTOs Pydantic.
- Core: configuracion y seguridad.

### Frontend

```text
frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   ├── hooks/
│   ├── store/
│   ├── routes/
│   └── types/
├── Dockerfile
└── tailwind.config.js
```

## Modelo de Datos

Tablas:
- users
- workspaces
- memberships
- projects

`memberships` implementa el RBAC (Role-Based Access Control) contextual:
- ADMIN
- EDITOR
- READER

## Datos Seed

Se cargan automaticamente al iniciar backend (via `seed.sql` idempotente):

- Usuario: `admin@test.com` / `admin123`
- Workspace Alfa (rol ADMIN)
- Workspace Beta (rol READER)
- Proyectos de ejemplo en ambos workspaces

## Flujo de Autenticacion

1. `POST /api/auth/login`
- Valida credenciales.
- Devuelve `user` y `workspaces` con rol por workspace.
- Setea cookie HTTPOnly de sesion base (no contextual).

2. `POST /api/auth/token`
- Recibe `{ "workspace_id": number }`.
- Toma usuario autenticado desde cookie de sesion.
- Emite JWT contextual con:
  - `workspace_id`
  - `role`

Para pruebas directas de backend (Swagger/Postman sin cookie), tambien acepta:
- `{ "workspace_id": number }` junto con cookie de sesion valida (`session_token`)

Este modo es solo para facilitar testing tecnico del endpoint sin depender del flujo de navegador.

3. Endpoints protegidos (`/api/projects`)
- Leen el contexto desde JWT.
- Aplican autorizacion por rol.

## Endpoints Implementados

### Auth
- `POST /api/auth/login`
- `POST /api/auth/token`

### Projects
- `GET /api/projects`
- `POST /api/projects` (solo ADMIN/EDITOR)

## Ejecucion con Docker

### Requisitos
- Docker Desktop
- Docker Compose v2

### Pasos

1. Desde la raiz del repositorio:

```bash
docker compose up --build
```

2. URLs:
- Frontend: http://localhost:3000
- Backend (OpenAPI): http://localhost:8000/docs

## Variables de Entorno

### Backend (`backend/.env`)

- `APP_NAME`
- `ENV`
- `DEBUG`
- `DATABASE_URL`
- `JWT_SECRET_KEY`
- `JWT_ALGORITHM`
- `JWT_EXPIRE_MINUTES`
- `CORS_ORIGINS`

### Frontend (build arg Docker)

- `VITE_API_URL` (definido en `docker-compose.yml`)

## Decisiones Tecnicas

- Monolito modular para maximizar claridad y mantenibilidad sin sobreingenieria.
- RBAC contextual basado en `memberships`.
- JWT contextual emitido solo despues de seleccionar workspace.
- Repositorios y servicios separados para facilitar testing y evolucion.
- Seed idempotente para levantar demo de forma repetible.

