import asyncio
from typing import Dict

from .github import get_repo
from .scorer import quality_score, health_score, complexity_score
from .stack import detect_stack
from .nlp import summarize


async def analyze_repository(repo_url: str) -> Dict:
    """Orchestrate repository analysis by calling other services.

    - Uses async GitHub client (httpx) with TTL caching
    - Calls pure scorer functions
    - Lazy-loads NLP model for summarization
    """
    # Parse owner/repo from URL (basic)
    parts = repo_url.strip().rstrip("/").split("/")
    if len(parts) < 2:
        raise ValueError("Invalid repository URL")
    owner = parts[-2]
    repo = parts[-1]

    # Fetch GitHub metadata (async + cached)
    gh = await get_repo(owner, repo)

    # Basic derived metrics (placeholders / pure computation)
    repo_meta = {
        "name": gh.get("name"),
        "owner": gh.get("owner", {}).get("login"),
        "description": gh.get("description"),
        "language": gh.get("language"),
        "topics": gh.get("topics", []),
        "stargazers_count": gh.get("stargazers_count", 0),
        "forks_count": gh.get("forks_count", 0),
        "open_issues": gh.get("open_issues_count", 0),
        "has_readme": True if gh.get("has_pages") or gh.get("homepage") else False,
        "has_license": bool(gh.get("license")),
        "recent_commits": 1,  # TODO: compute from commits API
        "updated_recently": True,
    }

    # Score calculations (pure, fast)
    q_score = quality_score(repo_meta)
    h_score = health_score(repo_meta)

    # Complexity metrics would normally come from static analysis
    complexity_metrics = {"num_files": 100, "avg_cyclomatic_complexity": 2.5}
    c_score = complexity_score(complexity_metrics)

    # Detect tech stack
    stack = detect_stack(repo_meta)

    # NLP summarization (lazy-loaded model) - run concurrently where possible
    ai_summary = await summarize(gh.get("description") or "", max_length=120) if gh.get("description") else ""

    result = {
        "repository": repo_meta,
        "scores": {
            "quality": q_score,
            "health": h_score,
            "complexity": c_score,
        },
        "complexity_metrics": complexity_metrics,
        "tech_stack": stack,
        "ai_summary": ai_summary,
    }

    return result
