"""
ML Analysis Engine for GitHub Repositories.
"""

from __future__ import annotations

import datetime
import re
from typing import Any

from app.schemas import (
    CodeFile,
    CodeQualityBreakdown,
    ComplexFile,
    ComplexityResult,
    DetectedFramework,
    FullAnalysisResponse,
    HealthScoreBreakdown,
    MLAnalysisResult,
    RepoAnalysisResponse,
    TechStackResult,
)

# Lazy-loaded HuggingFace pipeline
_SUMMARIZER: Any = None


def _get_summarizer() -> Any:
    global _SUMMARIZER
    if _SUMMARIZER is None:
        from transformers import pipeline
        # Load the pipeline explicitly avoiding device limits, use CPU or local GPU
        # facebook/bart-large-cnn is heavy, so we load it once
        _SUMMARIZER = pipeline("summarization", model="facebook/bart-large-cnn", device=-1)
    return _SUMMARIZER


def generate_ai_summary(readme_content: str | None) -> tuple[str | None, bool]:
    """Summarize README into ~3 sentences. Return (summary, is_available)."""
    if not readme_content or len(readme_content.strip()) < 50:
        return None, False

    try:
        summarizer = _get_summarizer()
        # BART max token usually 1024. We'll truncate the text roughly.
        text_to_summarize = readme_content[:3000]
        
        # We want about 3 sentences. Using standard params for BART.
        result = summarizer(
            text_to_summarize, 
            max_length=130, 
            min_length=30, 
            do_sample=False
        )
        summary = result[0]["summary_text"].strip()
        return summary, True
    except Exception as e:
        print(f"Summarization error: {e}")
        return None, False


def detect_tech_stack(languages: dict[str, int], files: list[CodeFile]) -> TechStackResult:
    """Detect frameworks and compile language percentages."""
    total_bytes = sum(languages.values())
    percentages = {}
    if total_bytes > 0:
        for lang, count in languages.items():
            percentages[lang] = round((count / total_bytes) * 100, 2)
            
    primary_language = max(languages, key=languages.get) if languages else None

    frameworks: list[DetectedFramework] = []
    inferred_tools: set[str] = set()

    file_paths = [f.path.lower() for f in files]
    file_contents = {f.path.lower(): f.content for f in files}

    # Simple heuristic checks
    has_package_json = any("package.json" in path for path in file_paths)
    has_requirements = any("requirements.txt" in path for path in file_paths)
    
    for path in file_paths:
        if "dockerfile" in path:
            inferred_tools.add("Docker")
        if ".github/workflows" in path:
            inferred_tools.add("GitHub Actions")

    if has_package_json:
        # Check contents if available, else just guess based on frontend logic
        pkg_content = next((v for k, v in file_contents.items() if "package.json" in k), "")
        if "react" in pkg_content.lower():
            frameworks.append(DetectedFramework(name="React", category="Frontend Framework", confidence="high"))
        elif "vue" in pkg_content.lower():
            frameworks.append(DetectedFramework(name="Vue", category="Frontend Framework", confidence="high"))
        elif "next" in pkg_content.lower():
            frameworks.append(DetectedFramework(name="Next.js", category="Fullstack Framework", confidence="high"))
        if "express" in pkg_content.lower():
            frameworks.append(DetectedFramework(name="Express", category="Backend Framework", confidence="high"))

    if has_requirements:
        req_content = next((v for k, v in file_contents.items() if "requirements.txt" in k), "")
        if "django" in req_content.lower():
            frameworks.append(DetectedFramework(name="Django", category="Backend Framework", confidence="high"))
        if "flask" in req_content.lower():
            frameworks.append(DetectedFramework(name="Flask", category="Backend Framework", confidence="high"))
        if "fastapi" in req_content.lower():
            frameworks.append(DetectedFramework(name="FastAPI", category="Backend Framework", confidence="high"))

    # Fallback heuristics based on languages if no files matched
    if not frameworks:
        if "Jupyter Notebook" in languages:
            inferred_tools.add("Jupyter")

    return TechStackResult(
        language_percentages=percentages,
        frameworks=frameworks,
        inferred_tools=list(inferred_tools),
        primary_language=primary_language,
    )


def calculate_code_quality(files: list[CodeFile], has_readme: bool, readme_len: int) -> CodeQualityBreakdown:
    """Analyze comment ratio, function lengths, and naming conventions for 0-10 scores."""
    if not files:
        return CodeQualityBreakdown(
            comment_ratio_score=0, function_length_score=0, naming_convention_score=0,
            readme_score=0, overall=0, grade="N/A", details={"info": "No code files to analyze"}
        )

    total_lines = 0
    total_comments = 0
    total_functions = 0
    snake_case_count = 0
    camel_case_count = 0

    for f in files:
        lines = f.content.split("\n")
        total_lines += len(lines)
        for line in lines:
            line = line.strip()
            # Basic comment detection
            if line.startswith("#") or line.startswith("//") or line.startswith("/*") or line.startswith("*"):
                total_comments += 1
            
            # Basic function detection (Python, JS, etc.)
            if line.startswith("def ") or line.startswith("function ") or "=>" in line:
                total_functions += 1
                match = re.search(r"(?:def|function)\s+([a-zA-Z_0-9]+)", line)
                if match:
                    name = match.group(1)
                    if "_" in name and name.islower():
                        snake_case_count += 1
                    elif re.match(r"^[a-z]+(?:[A-Z][a-z]+)*$", name):
                        camel_case_count += 1

    # 1. Comment Ratio Score (Ideal ~ 10-20%)
    comment_ratio = total_comments / max(total_lines, 1)
    if comment_ratio > 0.05:
        comment_score = min(10.0, (comment_ratio / 0.15) * 10)
    else:
        comment_score = 3.0

    # 2. Function Length Score (Ideal: more functions = smaller average length)
    avg_func_len = total_lines / max(total_functions, 1)
    if avg_func_len < 20:
        func_score = 10.0
    elif avg_func_len < 50:
        func_score = 8.0
    elif avg_func_len < 100:
        func_score = 5.0
    else:
        func_score = 2.0

    # 3. Naming Convention
    total_named = snake_case_count + camel_case_count
    if total_named > 0:
        dominant_ratio = max(snake_case_count, camel_case_count) / total_named
        name_score = min(10.0, (dominant_ratio - 0.5) * 20 + 5) if dominant_ratio > 0.5 else 5.0
    else:
        name_score = 8.0  # neutral if couldn't detect

    # 4. README Score
    if has_readme:
        readme_score = min(10.0, (readme_len / 1000) * 10) if readme_len > 0 else 2.0
    else:
        readme_score = 0.0

    # Weights
    weights = {'comment': 0.2, 'func': 0.3, 'name': 0.2, 'readme': 0.3}
    overall_score = round(
        (comment_score * weights['comment']) +
        (func_score * weights['func']) +
        (name_score * weights['name']) +
        (readme_score * weights['readme']), 2
    )

    if overall_score >= 9: grade = "A"
    elif overall_score >= 8: grade = "B"
    elif overall_score >= 6.5: grade = "C"
    elif overall_score >= 5: grade = "D"
    else: grade = "F"

    return CodeQualityBreakdown(
        comment_ratio_score=round(comment_score, 2),
        function_length_score=round(func_score, 2),
        naming_convention_score=round(name_score, 2),
        readme_score=round(readme_score, 2),
        overall=overall_score,
        grade=grade,
        details={
            "comment_ratio": f"{round(comment_ratio * 100, 1)}% comments",
            "avg_function_length": f"~{round(avg_func_len)} lines/function",
            "naming_consistency": f"{round(max(snake_case_count, camel_case_count)/max(total_named, 1)*100)}% dominant style"
        }
    )


def analyze_complexity(files: list[CodeFile]) -> ComplexityResult:
    """Analyze the metrics for the fetched sample files."""
    if not files:
        return ComplexityResult(
            total_files=0, total_lines=0, avg_file_size_lines=0, avg_file_size_bytes=0, top_complex_files=[]
        )

    file_stats = []
    total_lines = 0
    total_bytes = 0

    for f in files:
        lines = len(f.content.split("\n"))
        total_lines += lines
        total_bytes += f.size_bytes
        file_stats.append({
            "path": f.path,
            "lines": lines,
            "size_bytes": f.size_bytes,
        })

    # Sort to find largest
    file_stats.sort(key=lambda x: x["lines"], reverse=True)
    
    top_complex = []
    for stat in file_stats[:3]:
        top_complex.append(ComplexFile(
            path=stat["path"],
            lines=stat["lines"],
            size_bytes=stat["size_bytes"],
            complexity_reason="High line count (Top 3 largest in sample)"
        ))

    return ComplexityResult(
        total_files=len(files), # Note: this is files fetched (max 10), not whole repo
        total_lines=total_lines,
        avg_file_size_lines=round(total_lines / len(files), 1),
        avg_file_size_bytes=round(total_bytes / len(files), 1),
        top_complex_files=top_complex
    )


def calculate_health_score(repo: RepoAnalysisResponse) -> HealthScoreBreakdown:
    """Combine meta signals into a 0-100 repo health score."""
    score = 0
    components = {}

    has_readme = bool(repo.readme_content and len(repo.readme_content.strip()) > 50)
    if has_readme:
        score += 20
        components["readme"] = 20

    has_license = bool(repo.license_name)
    if has_license:
        score += 15
        components["license"] = 15

    has_desc = bool(repo.description)
    if has_desc:
        score += 10
        components["description"] = 10

    has_topics = len(repo.topics) > 0
    if has_topics:
        score += 5
        components["topics"] = 5

    # Recent activity
    recent_activity = False
    if repo.updated_at:
        try:
            # Handle standard ISO 8601 "Z" suffix
            updated_str = repo.updated_at.replace("Z", "+00:00")
            updated = datetime.datetime.fromisoformat(updated_str)
            now = datetime.datetime.now(datetime.timezone.utc)
            days_since = (now - updated).days
            if days_since < 90:
                recent_activity = True
                activity_score = max(0, 20 - int((days_since / 90) * 20))
                score += activity_score
                components["recent_activity"] = activity_score
            else:
                components["recent_activity"] = 0
        except Exception:
            pass

    # Contributors
    contrib_score = min(15, len(repo.contributors) * 3)
    score += contrib_score
    components["contributors"] = contrib_score

    # Open Issues ratio
    open_issues_ratio = 0.0
    issues_score = 15
    if repo.open_issues > 0:
        open_issues_ratio = repo.open_issues / max(repo.stars, 1)
        # penalty if heavy issues unhandled compared to popularity
        if open_issues_ratio > 0.5:
            issues_score = 0
        elif open_issues_ratio > 0.1:
            issues_score = 5
        elif open_issues_ratio > 0.05:
            issues_score = 10
    score += issues_score
    components["issue_ratio"] = issues_score

    if score >= 90: grade = "A"
    elif score >= 80: grade = "B"
    elif score >= 65: grade = "C"
    elif score >= 50: grade = "D"
    else: grade = "F"

    return HealthScoreBreakdown(
        score=score,
        grade=grade,
        has_readme=has_readme,
        has_license=has_license,
        has_description=has_desc,
        has_topics=has_topics,
        recent_activity=recent_activity,
        contributor_count=len(repo.contributors),
        open_issues_ratio=round(open_issues_ratio, 3),
        component_scores=components
    )


def run_full_analysis(repo: RepoAnalysisResponse) -> FullAnalysisResponse:
    """Run all ML/heuristic steps and inject them into the Full response."""
    # 1. AI Summary
    summary, summary_avail = generate_ai_summary(repo.readme_content)

    # 2. Tech Stack
    tech_stack = detect_tech_stack(repo.languages, repo.code_files)

    # 3. Code Quality
    code_quality = calculate_code_quality(
        files=repo.code_files, 
        has_readme=summary_avail, 
        readme_len=len(repo.readme_content or "")
    )

    # 4. Complexity
    complexity = analyze_complexity(repo.code_files)

    # 5. Health Score
    health_score = calculate_health_score(repo)

    ml_result = MLAnalysisResult(
        ai_summary=summary,
        ai_summary_available=summary_avail,
        tech_stack=tech_stack,
        code_quality=code_quality,
        complexity=complexity,
        health_score=health_score
    )

    # Convert base RepoAnalysisResponse to dict, add ml_analysis
    base_data = repo.model_dump()
    return FullAnalysisResponse(
        **base_data,
        ml_analysis=ml_result
    )
