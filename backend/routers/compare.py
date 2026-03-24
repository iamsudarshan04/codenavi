from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()


class CompareRequest(BaseModel):
    repo_urls: List[str]


@router.post("/compare")
async def compare(req: CompareRequest):
    # Placeholder - in real impl, call analyzer for each repo and compare
    return {"repos": req.repo_urls, "message": "comparison placeholder"}
