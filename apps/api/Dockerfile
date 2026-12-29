# Local development only. In production the API runs as a Vercel function.
FROM astral/uv:python3.13-trixie-slim

WORKDIR /code
# Keep the virtualenv outside /code so that nothing mounted there can hide it.
ENV UV_PROJECT_ENVIRONMENT=/opt/venv PATH="/opt/venv/bin:$PATH" PYTHONUNBUFFERED=1

COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev

COPY app ./app

CMD ["uvicorn", "app.main:app", "--reload", "--reload-dir", "app", "--host", "0.0.0.0", "--port", "8000"]
