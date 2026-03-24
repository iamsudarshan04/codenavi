from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.endpoints import router as api_router
from .config import settings

app = FastAPI(
    title="GitHub Repo Analyzer API",
    description="API for analyzing GitHub repositories with AI-powered insights",
    version="2.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://your-vercel-app.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(api_router, prefix="/api", tags=["repositories"])

@app.get("/")
async def root():
    return {
        "message": "GitHub Repo Analyzer API",
        "version": "2.0.0",
        "endpoints": {
            "analyze": "/api/repos/{owner}/{repo}",
            "compare": "/api/compare",
            "chat": "/api/chat",
            "search": "/api/repos/search"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": "2.0.0"}
