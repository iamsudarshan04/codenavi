"""
All GitHub REST API interactions live here.
An httpx.AsyncClient is shared across the app lifetime (see main.py lifespan).
"""

from __future__ import annotations

import base64
import os
from pathlib import PurePosixPath
from typing import Any

import httpx

from app.config import (
    BINARY_EXTENSIONS,
    GITHUB_API_BASE,
    GITHUB_TOKEN,
    MAX_FILE_SIZE_BYTES,
    TOP_CODE_FILES,
)
from app.exceptions import (
    GitHubAPIError,
    PrivateRepoError,
    RateLimitError,
    RepoNotFoundError,
)
from app.schemas import CodeFile, ContributorInfo, RepoAnalysisResponse


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _build_headers() -> dict[str, str]:
    """Return request headers, injecting GitHub token when available."""
    headers = {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"
    return headers


async def _get(client: httpx.AsyncClient, url: str) -> Any:
    """
    Perform a GET against the GitHub REST API and translate HTTP errors into
    typed domain exceptions so callers never see raw httpx exceptions.
    """
    resp = await client.get(url, headers=_build_headers(), follow_redirects=True)

    if resp.status_code == 200:
        return resp.json()

    if resp.status_code == 401:
        raise PrivateRepoError("Authentication required — this repo may be private.")

    if resp.status_code == 403:
        # Could be rate-limit OR auth scope
        body = resp.json()
        if "rate limit" in body.get("message", "").lower():
            raise RateLimitError(
                "GitHub API rate limit exceeded. "
                "Add a GITHUB_TOKEN to .env to raise the limit to 5,000 req/hr."
            )
        raise PrivateRepoError(
            "Access forbidden — the repository is private or your token lacks scope."
        )

    if resp.status_code == 404:
        raise RepoNotFoundError("Repository not found. Check the URL and try again.")

    if resp.status_code == 451:
        raise GitHubAPIError("Repository unavailable for legal reasons (HTTP 451).")

    # Anything else is an unexpected upstream failure
    raise GitHubAPIError(
        f"Unexpected GitHub API response: HTTP {resp.status_code}."
    )


def _is_binary(filename: str) -> bool:
    ext = PurePosixPath(filename).suffix.lower()
    return ext in BINARY_EXTENSIONS


# ---------------------------------------------------------------------------
# Data-fetching functions
# ---------------------------------------------------------------------------

async def fetch_repo_metadata(
    client: httpx.AsyncClient, owner: str, repo: str
) -> dict[str, Any]:
    url = f"{GITHUB_API_BASE}/repos/{owner}/{repo}"
    return await _get(client, url)


async def fetch_languages(
    client: httpx.AsyncClient, owner: str, repo: str
) -> dict[str, int]:
    url = f"{GITHUB_API_BASE}/repos/{owner}/{repo}/languages"
    try:
        return await _get(client, url)
    except Exception:
        return {}


async def fetch_contributors(
    client: httpx.AsyncClient, owner: str, repo: str, limit: int = 10
) -> list[ContributorInfo]:
    url = f"{GITHUB_API_BASE}/repos/{owner}/{repo}/contributors?per_page={limit}&anon=false"
    try:
        data: list[dict] = await _get(client, url)
    except Exception:
        return []

    result = []
    for item in data[:limit]:
        if item.get("type") == "Bot":
            continue
        result.append(
            ContributorInfo(
                username=item.get("login", "unknown"),
                profile_url=item.get("html_url", ""),
                avatar_url=item.get("avatar_url", ""),
                contributions=item.get("contributions", 0),
            )
        )
    return result


async def fetch_readme(
    client: httpx.AsyncClient, owner: str, repo: str
) -> str | None:
    url = f"{GITHUB_API_BASE}/repos/{owner}/{repo}/readme"
    try:
        data = await _get(client, url)
    except RepoNotFoundError:
        # README is optional — no README is not an error
        return None
    except Exception:
        return None

    raw = data.get("content", "")
    encoding = data.get("encoding", "base64")
    if encoding == "base64":
        try:
            return base64.b64decode(raw).decode("utf-8", errors="replace")
        except Exception:
            return None
    return raw  # already plain text (rare)


async def _collect_tree_files(
    client: httpx.AsyncClient, owner: str, repo: str, branch: str
) -> list[dict]:
    """
    Use the Git Trees API (recursive) to get every blob path + size.
    Falls back to an empty list on any error.
    """
    url = (
        f"{GITHUB_API_BASE}/repos/{owner}/{repo}/git/trees/{branch}"
        f"?recursive=1"
    )
    try:
        data = await _get(client, url)
    except Exception:
        return []

    return [
        item
        for item in data.get("tree", [])
        if item.get("type") == "blob"
    ]


async def fetch_code_files(
    client: httpx.AsyncClient, owner: str, repo: str, branch: str
) -> list[CodeFile]:
    """
    1. List every blob path via the recursive tree API.
    2. Filter out binary / oversized files.
    3. Fetch up to TOP_CODE_FILES file contents via /contents API.
    4. Decode base64 → UTF-8 text; skip files that aren't valid text.
    """
    blobs = await _collect_tree_files(client, owner, repo, branch)

    # Good candidates: non-binary, size within limit
    candidates = [
        b for b in blobs
        if not _is_binary(b.get("path", ""))
        and b.get("size", 0) <= MAX_FILE_SIZE_BYTES
        and b.get("size", 0) > 0
    ]

    # Prefer shorter paths (root-level / shallow files are usually more important)
    candidates.sort(key=lambda b: (b["path"].count("/"), b.get("size", 0)))

    code_files: list[CodeFile] = []

    for blob in candidates:
        if len(code_files) >= TOP_CODE_FILES:
            break

        path: str = blob["path"]
        url = f"{GITHUB_API_BASE}/repos/{owner}/{repo}/contents/{path}"

        try:
            file_data = await _get(client, url)
        except Exception:
            continue  # skip inaccessible files silently

        raw_content = file_data.get("content", "")
        encoding = file_data.get("encoding", "base64")

        if encoding == "base64":
            try:
                decoded = base64.b64decode(raw_content).decode(
                    "utf-8", errors="strict"
                )
            except (UnicodeDecodeError, Exception):
                # Turns out it's binary — skip
                continue
        else:
            decoded = raw_content

        code_files.append(
            CodeFile(
                path=path,
                name=os.path.basename(path),
                size_bytes=file_data.get("size", len(decoded)),
                content=decoded,
            )
        )

    return code_files


# ---------------------------------------------------------------------------
# Orchestrator
# ---------------------------------------------------------------------------

async def analyze_repository(
    client: httpx.AsyncClient, owner: str, repo: str
) -> RepoAnalysisResponse:
    """
    Fetch all data for a repo and assemble the final response object.
    Designed so that non-critical failures (languages, readme, code files)
    degrade gracefully without failing the whole request.
    """
    # 1. Core metadata (this must succeed — raises on error)
    meta = await fetch_repo_metadata(client, owner, repo)

    branch: str = meta.get("default_branch", "main")

    # 2. Languages, contributors, README, code files  (best-effort, parallel)
    import asyncio

    languages, contributors, readme, code_files = await asyncio.gather(
        fetch_languages(client, owner, repo),
        fetch_contributors(client, owner, repo),
        fetch_readme(client, owner, repo),
        fetch_code_files(client, owner, repo, branch),
    )

    license_name: str | None = None
    if meta.get("license") and meta["license"].get("name"):
        license_name = meta["license"]["name"]

    return RepoAnalysisResponse(
        owner=owner,
        repo_name=repo,
        full_name=meta.get("full_name", f"{owner}/{repo}"),
        html_url=meta.get("html_url", f"https://github.com/{owner}/{repo}"),
        description=meta.get("description"),
        homepage=meta.get("homepage") or None,
        stars=meta.get("stargazers_count", 0),
        forks=meta.get("forks_count", 0),
        watchers=meta.get("watchers_count", 0),
        open_issues=meta.get("open_issues_count", 0),
        default_branch=branch,
        topics=meta.get("topics", []),
        license_name=license_name,
        created_at=meta.get("created_at"),
        updated_at=meta.get("updated_at"),
        language=meta.get("language"),
        languages=languages,
        contributors=contributors,
        readme_content=readme,
        code_files=code_files,
    )
