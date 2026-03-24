"""
Custom exception hierarchy and FastAPI exception handlers.
"""

from __future__ import annotations

from fastapi import Request
from fastapi.responses import JSONResponse


# ---------------------------------------------------------------------------
# Domain exceptions
# ---------------------------------------------------------------------------

class GitHubAnalyzerError(Exception):
    """Base class for all domain errors."""
    status_code: int = 500
    error: str = "internal_error"

    def __init__(self, detail: str = ""):
        self.detail = detail
        super().__init__(detail)


class InvalidRepoURLError(GitHubAnalyzerError):
    status_code = 422
    error = "invalid_repo_url"


class RepoNotFoundError(GitHubAnalyzerError):
    status_code = 404
    error = "repo_not_found"


class PrivateRepoError(GitHubAnalyzerError):
    status_code = 403
    error = "private_repo"


class RateLimitError(GitHubAnalyzerError):
    status_code = 429
    error = "rate_limit_exceeded"


class GitHubAPIError(GitHubAnalyzerError):
    status_code = 502
    error = "github_api_error"


# ---------------------------------------------------------------------------
# FastAPI exception handler (registered in main.py)
# ---------------------------------------------------------------------------

async def analyzer_exception_handler(
    request: Request, exc: GitHubAnalyzerError
) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.error, "detail": exc.detail},
    )
