# 1. Keep each app's tooling separate

Status: accepted, December 2026

## Context

The repository holds a TypeScript app and a Python app. They share no code. Each one deploys as its own Vercel project with its own root directory.

## Decision

`apps/web` has its own `package.json` and pnpm lockfile, and `apps/api` has its own `pyproject.toml` and uv lockfile. There is no root `package.json`, pnpm workspace or task runner.

## Alternatives

- **pnpm workspace with Turborepo.** Useful for several JavaScript packages that depend on each other. Here there is one, and Turborepo would only wrap the Python commands.
- **Two repositories.** A change to an API endpoint and the page that uses it would need two pull requests, merged in the right order.

## Consequences

- Each CI job installs only what its app needs.
- No single command checks both apps. You run the checks in each folder, or rely on CI.
- If a second JavaScript package appears, revisit this.
