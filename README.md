# ✅ PERN Todo — Final Portfolio Project

Codecademy **Full-Stack Engineer Career Path** — Final PERN Portfolio Project.

A full CRUD todo application demonstrating the complete PERN stack:
**P**ostgreSQL · **E**xpress · **R**eact · **N**ode.

Live demo: _coming after Render deploy_

## Tech stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Front-end | React 18 (Vite), CSS custom design system   |
| Back-end  | Node.js, Express.js                         |
| Database  | PostgreSQL 16 (Docker)                      |
| Testing   | node:test (5 API integration tests)         |
| VCS       | Git + GitHub                                |

## Features

- Full CRUD: create / toggle / delete todos (optimistic React state)
- Input validation (title length + type checks, 400 responses)
- 404 handling for missing resources
- Error banner with dismiss (error-state recovery)
- Responsive dark UI, rise-in animation, reduced clutter on mobile
- REST API: `GET/POST /api/todos`, `PUT/DELETE /api/todos/:id`

## Component hierarchy

```
App (state: todos, error, loading)
├── ErrorBanner
├── TodoForm        (local state: title, busy)
└── TodoList
    └── TodoItem    (checkbox toggle + delete)
```

State lives in `App` — the single source of truth; leaf components stay
stateless (except the form's transient input state).

## API design

| Method   | Route              | Body                    | Returns        |
|----------|--------------------|-------------------------|----------------|
| `GET`    | `/api/todos`       | —                       | `Todo[]`       |
| `POST`   | `/api/todos`       | `{ "title": string }`   | `201 Todo`     |
| `PUT`    | `/api/todos/:id`   | `{ "completed": bool }` | `200 Todo`     |
| `DELETE` | `/api/todos/:id`   | —                       | `204`          |

Schema: `todos (id SERIAL PK, title TEXT NOT NULL, completed BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT now())`

All queries are **parameterized** (`$1`) — no SQL injection surface.

## Run locally

```bash
# 1. Start PostgreSQL (Docker)
docker run -d --name pern-pg -e POSTGRES_PASSWORD=pernapp123 \
  -e POSTGRES_DB=pernapp -p 5433:5432 postgres:16

# 2. Create the table
docker exec pern-pg psql -U postgres -d pernapp -c \
  "CREATE TABLE todos (id SERIAL PRIMARY KEY, title TEXT NOT NULL, completed BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT now());"

# 3. Install + run
npm install
npm run dev        # API :4000 + Vite :5173 (proxied)
```

## Tests

```bash
node --test server/tests/*.test.js   # 5/5 passing
```

## Future work

- User accounts (JWT auth per endpoint security requirements)
- Docker Compose for one-command startup
- CI/CD via GitHub Actions
- Drag-to-reorder
