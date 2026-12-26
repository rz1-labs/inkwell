# Inkwell

A multi-author blog platform. Authors write in a Markdown editor with live preview and can ask an AI proofreader for suggestions, which they accept or reject one by one. Admins manage users, roles, posts and feature flags.

> **Status: in development.** The first release is planned for January 2027. The table below shows what works today.

## Why I built it

I wanted one project that covers the parts of a full stack app that tutorials usually skip: authentication without a hosted provider, permissions that hold up when someone calls the API directly, background jobs, and safe rendering of user content.

## Features

| Feature | Status |
| --- | --- |
| Project skeleton, Docker Compose and CI | Done |
| Posts API with drafts, publishing, tags and co-authors | Planned |
| Email and password sign-in with rotating refresh tokens | Planned |
| GitHub sign-in with safe account linking | Planned |
| Markdown editor with live preview and autosave | Planned |
| Cached, SEO-friendly public pages | Planned |
| Admin panel with four roles | Planned |
| Feature flags with percentage rollout | Planned |
| AI proofreading with Claude | Planned |

## Tech stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, TanStack Query, CodeMirror 6
- **Backend:** Python, FastAPI, Pydantic v2, SQLAlchemy 2 (async), Alembic
- **Data:** PostgreSQL, Redis
- **AI:** Claude API with structured outputs
- **Testing:** pytest, Vitest, React Testing Library, Playwright
- **Hosting:** Vercel, Neon and Upstash

## Architecture

```mermaid
flowchart LR
  Browser --> Web[Next.js]
  Web -->|/api rewrite| API[FastAPI]
  API --> PG[(PostgreSQL)]
  API --> Redis[(Redis)]
  API -->|job id| Queue[[Queue]]
  Queue --> Job[Proofreading job]
  Job --> PG
  Job --> Claude[Claude API]
```

The browser only talks to the Next.js origin, which forwards `/api/*` to FastAPI. That keeps the auth cookies first-party and avoids CORS. Permissions are checked in the API. The web app hides what a user can't do, but never relies on that for protection.

The diagram shows the planned design. Design decisions are recorded in [`docs/decisions`](docs/decisions).

## Run it locally

You need Docker.

```bash
git clone https://github.com/rz1-labs/inkwell.git
cd inkwell
cp .env.example .env
docker compose up
```

Then open:

- Web app: http://localhost:3000
- API docs: http://localhost:8000/docs
- API health check, through the web app: http://localhost:3000/api/v1/healthz

Changes to the code reload on their own. After changing a dependency, run `docker compose up --build -V`.

## Run the checks

You need [uv](https://docs.astral.sh/uv/), Node.js 24.15 or later and pnpm.

```bash
cd apps/api
uv sync
uv run ruff check
uv run ruff format --check
uv run mypy
uv run pytest
```

```bash
cd apps/web
pnpm install
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
API_INTERNAL_URL=http://localhost:8000/api/v1 pnpm build
```

To check formatting and scan for secrets before each commit, run `uvx pre-commit install` once.

## Repository layout

```
apps/web    Next.js frontend
apps/api    FastAPI backend
docs        Decision records and learning notes
```

## License

[MIT](LICENSE)
