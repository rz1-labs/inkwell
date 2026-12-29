import pytest
from pydantic import ValidationError

from app.core.config import get_settings
from app.main import app, lifespan


async def test_startup_fails_without_a_database_url(monkeypatch: pytest.MonkeyPatch) -> None:
    get_settings.cache_clear()
    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.setenv("REDIS_URL", "redis://localhost:6379/0")

    with pytest.raises(ValidationError, match="database_url"):
        async with lifespan(app):
            pass
