from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import APIRouter, FastAPI

from app.core.config import get_settings
from app.routers import health


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    """Code before the yield runs at startup, code after it at shutdown."""
    get_settings()  # stop here if the configuration is invalid
    yield


app = FastAPI(title="Inkwell API", lifespan=lifespan)

api_v1 = APIRouter(prefix="/api/v1")
api_v1.include_router(health.router)

app.include_router(api_v1)
