"""
Pydantic models that define the clean JSON contract returned by the API.
All fields use snake_case. Optional fields default to None so missing GitHub
data never crashes serialization.
"""

from __future__ import annotations

from typing import Optional
from pydantic import BaseModel


# ---------------------------------------------------------------------------
# Sub-models — base GitHub data
# ---------------------------------------------------------------------------

class ContributorInfo(BaseModel):
    username: str
    profile_url: str
    avatar_url: str
    contributions: int


class CodeFile(BaseModel):
    path: str          # e.g. "src/utils/helper.py"
    name: str          # e.g. "helper.py"
    size_bytes: int
    content: str       # decoded UTF-8 text


# ---------------------------------------------------------------------------
# Top-level GitHub response
# ---------------------------------------------------------------------------

class RepoAnalysisResponse(BaseModel):
    # Identity
    owner: str
    repo_name: str
    full_name: str
    html_url: str

    # Metadata
    description: Optional[str] = None
    homepage: Optional[str] = None
    stars: int = 0
    forks: int = 0
    watchers: int = 0
    open_issues: int = 0
    default_branch: str = "main"
    topics: list[str] = []
    license_name: Optional[str] = None
    created_at: Optional[str] = None
    updated_at: Optional[str] = None
    language: Optional[str] = None

    languages: dict[str, int] = {}
    contributors: list[ContributorInfo] = []
    readme_content: Optional[str] = None
    code_files: list[CodeFile] = []


# ---------------------------------------------------------------------------
# ML Analysis sub-models
# ---------------------------------------------------------------------------

class DetectedFramework(BaseModel):
    name: str                   # e.g. "React"
    category: str               # e.g. "Frontend Framework"
    confidence: str             # "high" | "medium" | "low"


class TechStackResult(BaseModel):
    language_percentages: dict[str, float]   # {"Python": 87.3, "Shell": 12.7}
    frameworks: list[DetectedFramework]
    inferred_tools: list[str]                # e.g. ["Docker", "GitHub Actions"]
    primary_language: Optional[str] = None


class CodeQualityBreakdown(BaseModel):
    comment_ratio_score: float       # 0-10
    function_length_score: float     # 0-10
    naming_convention_score: float   # 0-10
    readme_score: float              # 0-10
    overall: float                   # 0-10 (weighted average)
    grade: str                       # A / B / C / D / F
    details: dict[str, str]          # human-readable per-factor explanation


class ComplexFile(BaseModel):
    path: str
    lines: int
    size_bytes: int
    complexity_reason: str           # e.g. "Largest file" / "Most functions"


class ComplexityResult(BaseModel):
    total_files: int
    total_lines: int
    avg_file_size_lines: float
    avg_file_size_bytes: float
    top_complex_files: list[ComplexFile]


class HealthScoreBreakdown(BaseModel):
    score: int                       # 0-100
    grade: str                       # A / B / C / D / F
    has_readme: bool
    has_license: bool
    has_description: bool
    has_topics: bool
    recent_activity: bool            # updated within 90 days
    contributor_count: int
    open_issues_ratio: float         # open_issues / max(stars, 1) — lower is better
    component_scores: dict[str, int] # breakdown: {factor: points_awarded}


class MLAnalysisResult(BaseModel):
    ai_summary: Optional[str] = None          # BART 3-sentence summary
    ai_summary_available: bool = True         # False when README was absent/too short
    tech_stack: TechStackResult
    code_quality: CodeQualityBreakdown
    complexity: ComplexityResult
    health_score: HealthScoreBreakdown
    issue_risk: Optional[IssuePredictionResponse] = None


# ---------------------------------------------------------------------------
# Full combined response
# ---------------------------------------------------------------------------

class FullAnalysisResponse(RepoAnalysisResponse):
    """GitHub metadata + all ML analysis results."""
    ml_analysis: MLAnalysisResult


# ---------------------------------------------------------------------------
# Error response (used for 4xx / 5xx)
# ---------------------------------------------------------------------------

class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None


class IssuePredictionResponse(BaseModel):
    risk_level: str
    confidence: float
    top_factors: list[str]

# ---------------------------------------------------------------------------
# ML Analysis sub-models
# ---------------------------------------------------------------------------
