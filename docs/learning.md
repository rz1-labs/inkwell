# Learning notes

## M1: skeleton

### Coming from Express

| Here | Closest thing in Node | What differs |
| --- | --- | --- |
| `uv`, `pyproject.toml`, `uv.lock` | pnpm, `package.json`, `pnpm-lock.yaml` | `uv run` uses the project's virtualenv, so you never activate it |
| `APIRouter` | `express.Router()` | The type hints on a handler also validate data and generate the OpenAPI docs |
| `-> HealthResponse` on a handler | `res.json(schema.parse(data))` | FastAPI validates and serialises the return value against that model |
| `Settings(BaseSettings)` | `z.object({...}).parse(process.env)` | The class is both the schema and the type, so there is no `z.infer` |
| `lifespan` | Code around `app.listen()` and a `SIGTERM` handler | One function: startup before the `yield`, shutdown after it |
| `@lru_cache` on `get_settings` | A module-level `let cached` | It caches the return value, but not an exception |
| `ASGITransport` in tests | `supertest(app)` | It calls the app in-process and skips `lifespan` |
| A pytest fixture | `beforeEach` and `afterEach` | A test asks for a fixture by naming it as a parameter |

### Interview questions

1. Why does `/healthz` not check Postgres or Redis, and what could go wrong if it did?
2. Why does the browser reach the API through a Next.js rewrite instead of calling it directly with CORS? What does that cost?
3. What happens if the API starts without `DATABASE_URL`? Why is that better than finding out on the first query?
