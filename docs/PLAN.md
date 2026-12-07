# Component hierarchy + mockup (wireframe) — planning docs for the Final PERN App

## UI mockup (ASCII)

┌──────────────────────────────────────────┐
│  ✅ PERN Todo                            │
│  PostgreSQL · Express · React · Node     │
│  ┌─────────────────────────────┬──────┐  │
│  │ What needs to be done?      │ Add  │  │
│  └─────────────────────────────┴──────┘  │
│  2 total · 1 remaining                   │
│  ┌────────────────────────────────────┐  │
│  │ ☐ Ship the final PERN app       ✕  │  │
│  │ ☑ Live test from browser        ✕  │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘

## Components derived from the mockup

| UI region            | Component    | Props                        |
|----------------------|--------------|------------------------------|
| page shell + state   | App          | — (owns todos/error/loading) |
| error strip          | ErrorBanner  | message, onDismiss           |
| input row + button   | TodoForm     | onAdd                        |
| list                 | TodoList     | todos, onToggle, onDelete    |
| row                  | TodoItem     | todo, onToggle, onDelete     |

## Hierarchy

App → ErrorBanner, TodoForm, TodoList → TodoItem

## Where state lives

- `todos` (server truth mirrored) — **App** (needed by list + meta line)
- `error` — **App** (any child can raise it via failed callbacks)
- `loading` — **App** (first fetch)
- `title` + `busy` — **TodoForm** (transient input state, no one else needs it)
