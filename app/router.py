"""
Router for the /api/v1/analyze family of endpoints.
"""

from __future__ import annotations

import re
from typing import Annotated

from fastapi import APIRouter, Query, Request
from fastapi.responses import JSONResponse

from app.exceptions import InvalidRepoURLError
from app.github_service import analyze_repository
from app.schemas import FullAnalysisResponse, IssuePredictionResponse

from app.analysis_engine import run_full_analysis
from app.issue_predictor import predict_risk

router = APIRouter(prefix="/api/v1", tags=["analyzer"])


# ---------------------------------------------------------------------------
# URL parsing helper
# ---------------------------------------------------------------------------

# Accepts:
#   https://github.com/owner/repo
#   https://github.com/owner/repo/
#   https://github.com/owner/repo.git
#   github.com/owner/repo
_GITHUB_URL_RE = re.compile(
    r"(?:https?://)?(?:www\.)?github\.com/([a-zA-Z0-9_.-]+)/([a-zA-Z0-9_.-]+?)(?:\.git)?/?$"
)


def _parse_github_url(url: str) -> tuple[str, str]:
    """Return (owner, repo) or raise InvalidRepoURLError."""
    url = url.strip()
    match = _GITHUB_URL_RE.match(url)
    if not match:
        raise InvalidRepoURLError(
            f"'{url}' is not a valid GitHub repository URL. "
            "Expected format: https://github.com/owner/repo"
        )
    owner, repo = match.group(1), match.group(2)
    return owner, repo


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@router.get(
    "/analyze",
    response_model=FullAnalysisResponse,
    summary="Analyze a public GitHub repository + ML Insights",
    description=(
        "Fetch GitHub metadata, languages, contributors, README, and top code files, "
        "and process them through the ML engine (tech stack, code quality, complexity, "
        "health score, and AI summary) in one request."
    ),
)
async def analyze_repo(
    request: Request,
    repo_url: Annotated[
        str,
        Query(
            alias="repo_url",
            description="Full GitHub repo URL, e.g. https://github.com/tiangolo/fastapi",
            example="https://github.com/tiangolo/fastapi",
        ),
    ],
) -> FullAnalysisResponse:
    owner, repo = _parse_github_url(repo_url)
    client = request.app.state.http_client
    
    # 1. Fetch raw GitHub data
    base_repo_data = await analyze_repository(client, owner, repo)
    
    # 2. Run ML Analysis
    full_analysis = run_full_analysis(base_repo_data)
    
    # 3. Add prediction
    prediction_data = predict_risk(full_analysis)
    full_analysis.ml_analysis.issue_risk = IssuePredictionResponse(
        risk_level=prediction_data["risk_level"],
        confidence=prediction_data["confidence"],
        top_factors=prediction_data["top_factors"]
    )
    
    return full_analysis


@router.get(
    "/parse-url",
    summary="Parse a GitHub URL into owner and repo name",
    description="Utility endpoint — validates a GitHub URL and returns only the owner/repo split.",
)
async def parse_url(
    repo_url: Annotated[
        str,
        Query(
            alias="repo_url",
            description="GitHub repo URL to parse",
        ),
    ],
) -> dict:
    owner, repo = _parse_github_url(repo_url)
    return {
        "owner": owner,
        "repo": repo,
        "full_name": f"{owner}/{repo}",
        "api_url": f"https://api.github.com/repos/{owner}/{repo}",
    }


@router.get(
    "/predict-issues",
    response_model=IssuePredictionResponse,
    summary="Predict the risk level for bug/issue accumulation",
    description="Runs a robust machine learning regression (Random Forest) over the repository's feature set mapping statistics against actual issue density patterns globally."
)
async def predict_issues(
    request: Request,
    repo_url: Annotated[
        str,
        Query(
            alias="repo_url",
            description="Full GitHub repo URL",
        ),
    ],
) -> IssuePredictionResponse:
    owner, repo = _parse_github_url(repo_url)
    client = request.app.state.http_client
    
    # 1. Fetch raw base repo
    base_repo_data = await analyze_repository(client, owner, repo)
    
    # 2. Run deterministic analysis engine
    full_analysis = run_full_analysis(base_repo_data)
    
    # 3. Predict the ML issue risk output
    prediction = predict_risk(full_analysis)
    
    return IssuePredictionResponse(
        repo_name=full_analysis.full_name,
        risk_level=prediction["risk_level"],
        confidence=prediction["confidence"],
        top_factors=prediction["top_factors"]
    )

