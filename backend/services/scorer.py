from typing import Dict


def quality_score(repo_data: Dict) -> float:
    """Compute a simple code quality score (0-1). Pure function."""
    score = 0.0
    if repo_data.get("has_readme"):
        score += 0.3
    if repo_data.get("has_tests"):
        score += 0.3
    if repo_data.get("has_license"):
        score += 0.2
    # activity normalized
    recent_commits = repo_data.get("recent_commits", 0)
    score += min(0.2, recent_commits / 10.0)
    return min(1.0, score)


def health_score(repo_data: Dict) -> float:
    """Compute repository health score (0-1)."""
    score = 0.0
    score += 0.4 * quality_score(repo_data)
    score += 0.3 * (1.0 if repo_data.get("open_issues", 0) < 20 else 0.5)
    score += 0.3 * (1.0 if repo_data.get("updated_recently") else 0.5)
    return min(1.0, score)


def complexity_score(metrics: Dict) -> float:
    """Estimate complexity from code metrics."""
    files = metrics.get("num_files", 1)
    avg_cc = metrics.get("avg_cyclomatic_complexity", 1.0)
    score = min(1.0, (avg_cc / 10.0) + (files / 1000.0))
    return score
