# 3. Use Docker for development only

Status: accepted, December 2026

## Context

Production runs on Vercel, which builds both apps from source. Docker is there so that one command starts the whole stack on a laptop.

## Decision

Each app has one Dockerfile that runs its development server with reload. Compose mounts the source code into the containers. The installed dependencies stay inside the containers.

## Alternatives

- **Multi-stage production images.** Nothing would deploy them, so they could break without anyone noticing.
- **Docker for Postgres and Redis only, with the apps on the host.** Reloads are a little faster, but everyone then needs matching versions of Node, pnpm, Python and uv.

## Consequences

- A fresh clone needs only Docker.
- The containers don't prove that the production build works. CI runs `next build` for that.
- After a dependency change, run `docker compose up --build -V`. The `-V` flag replaces the old `node_modules` volume.
