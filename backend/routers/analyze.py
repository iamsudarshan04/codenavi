from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from ..services.analyzer import analyze_repository

router = APIRouter()


class AnalyzeRequest(BaseModel):
    repo_url: str


class RepositoryAnalysisResponse(BaseModel):
    repository: dict
    scores: dict
    complexity_metrics: dict
    tech_stack: dict
    ai_summary: Optional[str] = None


@router.post("/analyze", response_model=RepositoryAnalysisResponse)
async def analyze(req: AnalyzeRequest):
    try:
        result = await analyze_repository(req.repo_url)
        return result
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
