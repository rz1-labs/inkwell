from httpx import AsyncClient


async def test_healthz_reports_ok(client: AsyncClient) -> None:
    response = await client.get("/api/v1/healthz")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
