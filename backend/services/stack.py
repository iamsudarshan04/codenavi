from typing import Dict, List


def detect_stack(repo_data: Dict) -> Dict[str, List[str]]:
    """Detect tech stack heuristically from repository metadata."""
    languages = repo_data.get("language")
    detected = {"languages": [], "frameworks": []}
    if languages:
        detected["languages"] = [languages]

    # heuristics from topics, files, or package manifests
    topics = repo_data.get("topics", []) or []
    if any(t.lower() in ("react", "vite") for t in topics):
        detected["frameworks"].append("React")
    if any(t.lower() in ("django", "flask") for t in topics):
        detected["frameworks"].append("Django/Flask")

    return detected
