import httpx
from cachetools.func import ttl_cache
from typing import Optional
from ..config import settings


@ttl_cache(ttl=600, maxsize=1024)
async def get_repo(owner: str, repo: str) -> dict:
    """Fetch repository data from GitHub with TTL caching (10 minutes)."""
    headers = {"Accept": "application/vnd.github.v3+json"}
    if settings.github_token:
        headers["Authorization"] = f"token {settings.github_token}"

    url = f"https://api.github.com/repos/{owner}/{repo}"
    async with httpx.AsyncClient(timeout=10.0) as client:
        resp = await client.get(url, headers=headers)
        resp.raise_for_status()
        return resp.json()


@ttl_cache(ttl=600, maxsize=1024)
async def ping() -> bool:
    """Lightweight ping to GitHub to verify API access."""
    headers = {"Accept": "application/vnd.github.v3+json"}
    if settings.github_token:
        headers["Authorization"] = f"token {settings.github_token}"

    async with httpx.AsyncClient(timeout=5.0) as client:
        try:
            r = await client.get("https://api.github.com/", headers=headers)
            return r.status_code == 200
        except Exception:
            return False
