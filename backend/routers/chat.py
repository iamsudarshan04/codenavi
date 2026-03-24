from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Optional

router = APIRouter()


class ChatRequest(BaseModel):
    question: str
    repo_data: Dict
    conversation_history: Optional[List[Dict]] = []


class ChatResponse(BaseModel):
    answer: str
    conversation_history: List[Dict]


@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    # Placeholder chat - real impl would use OpenAI/Anthropic wrappers
    answer = f"Received question: {req.question}"
    history = (req.conversation_history or []) + [{"role": "assistant", "content": answer}]
    return ChatResponse(answer=answer, conversation_history=history)
