from fastapi import APIRouter

from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/healthz")
async def healthz() -> HealthResponse:
    """Liveness: the process is up and can answer a request.

    It doesn't check Postgres or Redis. Restarting the API can't fix a database outage,
    so a database outage must not make the API look dead.
    """
    return HealthResponse()
