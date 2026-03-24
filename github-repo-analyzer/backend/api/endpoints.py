from fastapi import APIRouter, HTTPException
from typing import List, Dict, Optional
from pydantic import BaseModel
import asyncio
from ..core.analyzer import RepoAnalyzer
from ..utils.github_client import GitHubClient
from ..config import settings
import openai
import anthropic

router = APIRouter()

# Pydantic models for request/response
class RepoAnalysisRequest(BaseModel):
    repo_url: str

class ComparisonRequest(BaseModel):
    repo1_url: str
    repo2_url: str

class ChatRequest(BaseModel):
    question: str
    repo_data: Dict
    conversation_history: Optional[List[Dict]] = []

class ChatResponse(BaseModel):
    answer: str
    conversation_history: List[Dict]

# Initialize services
github_client = GitHubClient(settings.github_token)
repo_analyzer = RepoAnalyzer()

@router.get("/repos/{owner}/{repo}")
async def get_repo_analysis(owner: str, repo: str):
    """Analyze a GitHub repository"""
    try:
        # Get repository data
        repo_data = github_client.get_repository(owner, repo)
        
        # Perform analysis
        analysis = repo_analyzer.analyze_repository(f"https://github.com/{owner}/{repo}")
        
        return {
            "repository": repo_data,
            "analysis": analysis
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/repos/analyze")
async def analyze_repository_url(request: RepoAnalysisRequest):
    """Analyze a repository by URL"""
    try:
        analysis = repo_analyzer.analyze_repository(request.repo_url)
        return analysis
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/compare")
async def compare_repositories(request: ComparisonRequest):
    """Compare two repositories side by side"""
    try:
        # Analyze both repositories concurrently
        repo1_analysis, repo2_analysis = await asyncio.gather(
            asyncio.to_thread(repo_analyzer.analyze_repository, request.repo1_url),
            asyncio.to_thread(repo_analyzer.analyze_repository, request.repo2_url)
        )
        
        # Extract URLs for parsing
        def extract_repo_info(url):
            parts = url.strip().rstrip('/').split('/')
            return parts[-2], parts[-1]
        
        repo1_owner, repo1_name = extract_repo_info(request.repo1_url)
        repo2_owner, repo2_name = extract_repo_info(request.repo2_url)
        
        # Get additional GitHub data
        repo1_github = github_client.get_repository(repo1_owner, repo1_name)
        repo2_github = github_client.get_repository(repo2_owner, repo2_name)
        
        # Create comparison
        comparison = {
            "repo1": {
                "url": request.repo1_url,
                "name": repo1_github["name"],
                "owner": repo1_github["owner"]["login"],
                "analysis": repo1_analysis,
                "github_data": repo1_github
            },
            "repo2": {
                "url": request.repo2_url,
                "name": repo2_github["name"],
                "owner": repo2_github["owner"]["login"],
                "analysis": repo2_analysis,
                "github_data": repo2_github
            },
            "comparison": {
                "health_score": {
                    "winner": "repo1" if repo1_analysis.healthScore.overall > repo2_analysis.healthScore.overall else "repo2",
                    "repo1_score": repo1_analysis.healthScore.overall,
                    "repo2_score": repo2_analysis.healthScore.overall
                },
                "code_quality": {
                    "winner": "repo1" if repo1_analysis.codeQuality.overall > repo2_analysis.codeQuality.overall else "repo2",
                    "repo1_score": repo1_analysis.codeQuality.overall,
                    "repo2_score": repo2_analysis.codeQuality.overall
                },
                "stars": {
                    "winner": "repo1" if repo1_github["stargazers_count"] > repo2_github["stargazers_count"] else "repo2",
                    "repo1_count": repo1_github["stargazers_count"],
                    "repo2_count": repo2_github["stargazers_count"]
                },
                "activity": {
                    "winner": "repo1" if repo1_github["updated_at"] > repo2_github["updated_at"] else "repo2",
                    "repo1_updated": repo1_github["updated_at"],
                    "repo2_updated": repo2_github["updated_at"]
                },
                "risk_level": {
                    "winner": "repo2" if repo1_analysis.riskAnalysis.riskLevel == "high" else "repo1",
                    "repo1_risk": repo1_analysis.riskAnalysis.riskLevel,
                    "repo2_risk": repo2_analysis.riskAnalysis.riskLevel
                }
            }
        }
        
        return comparison
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Comparison failed: {str(e)}")

@router.post("/chat", response_model=ChatResponse)
async def chat_about_repository(request: ChatRequest):
    """AI chatbot for repository questions"""
    try:
        # Choose AI provider
        if settings.openai_api_key:
            return await _chat_with_openai(request)
        elif settings.anthropic_api_key:
            return await _chat_with_anthropic(request)
        else:
            raise HTTPException(
                status_code=500, 
                detail="No AI API key configured. Please set OPENAI_API_KEY or ANTHROPIC_API_KEY"
            )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")

async def _chat_with_openai(request: ChatRequest) -> ChatResponse:
    """Chat using OpenAI API"""
    client = openai.OpenAI(api_key=settings.openai_api_key)
    
    # Create context prompt
    context = f"""
    You are an expert software engineer analyzing a GitHub repository. 
    Here's the repository analysis data:
    
    Repository: {request.repo_data.get('repository', {})}
    Health Score: {request.repo_data.get('healthScore', {})}
    Code Quality: {request.repo_data.get('codeQuality', {})}
    Tech Stack: {request.repo_data.get('techStack', {})}
    Risk Analysis: {request.repo_data.get('riskAnalysis', {})}
    AI Summary: {request.repo_data.get('aiSummary', {})}
    
    Answer the user's question based on this data. Be helpful, specific, and provide actionable insights.
    """
    
    messages = [
        {"role": "system", "content": context},
        {"role": "user", "content": request.question}
    ]
    
    # Add conversation history
    for msg in request.conversation_history[-5:]:  # Keep last 5 messages
        messages.append(msg)
    
    response = client.chat.completions.create(
        model=settings.openai_model,
        messages=messages,
        max_tokens=500,
        temperature=0.7
    )
    
    answer = response.choices[0].message.content
    
    # Update conversation history
    new_history = request.conversation_history + [
        {"role": "user", "content": request.question},
        {"role": "assistant", "content": answer}
    ]
    
    return ChatResponse(answer=answer, conversation_history=new_history)

async def _chat_with_anthropic(request: ChatRequest) -> ChatResponse:
    """Chat using Anthropic API"""
    client = anthropic.Anthropic(api_key=settings.anthropic_api_key)
    
    # Create context prompt
    context = f"""
    You are an expert software engineer analyzing a GitHub repository. 
    Here's the repository analysis data:
    
    Repository: {request.repo_data.get('repository', {})}
    Health Score: {request.repo_data.get('healthScore', {})}
    Code Quality: {request.repo_data.get('codeQuality', {})}
    Tech Stack: {request.repo_data.get('techStack', {})}
    Risk Analysis: {request.repo_data.get('riskAnalysis', {})}
    AI Summary: {request.repo_data.get('aiSummary', {})}
    
    Answer the user's question based on this data. Be helpful, specific, and provide actionable insights.
    """
    
    conversation = context + f"\n\nHuman: {request.question}\n\nAssistant:"
    
    response = client.messages.create(
        model=settings.anthropic_model,
        max_tokens=500,
        temperature=0.7,
        messages=[
            {"role": "user", "content": conversation}
        ]
    )
    
    answer = response.content[0].text
    
    # Update conversation history
    new_history = request.conversation_history + [
        {"role": "user", "content": request.question},
        {"role": "assistant", "content": answer}
    ]
    
    return ChatResponse(answer=answer, conversation_history=new_history)

@router.get("/repos/search")
async def search_repositories(query: str, limit: int = 10):
    """Search for repositories"""
    try:
        # This would integrate with GitHub search API
        # For now, return mock results
        return {
            "results": [],
            "total_count": 0,
            "query": query
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
