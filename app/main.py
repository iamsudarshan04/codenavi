"""
Application entry point.
- Configures CORS, lifespan (shared httpx client), exception handlers, and docs.
"""

from __future__ import annotations

from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.exceptions import GitHubAnalyzerError, analyzer_exception_handler
from app.router import router


# ---------------------------------------------------------------------------
# Lifespan: create / destroy shared async HTTP client
# ---------------------------------------------------------------------------

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    A single httpx.AsyncClient is created at startup and shared across all
    requests. This provides connection reuse (keep-alive) and avoids the
    overhead of opening a new TCP connection per request.
    """
    limits = httpx.Limits(max_connections=50, max_keepalive_connections=20)
    timeout = httpx.Timeout(30.0, connect=10.0)

    async with httpx.AsyncClient(limits=limits, timeout=timeout) as client:
        app.state.http_client = client
        yield
    # client is automatically closed when the context manager exits


# ---------------------------------------------------------------------------
# App factory
# ---------------------------------------------------------------------------

app = FastAPI(
    title="CodeNavi — GitHub Repository Analyzer API",
    description=(
        "Analyze any public GitHub repository: metadata, languages, "
        "contributors, README, and top source files — all in one request."
    ),
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)


# ---------------------------------------------------------------------------
# CORS middleware  (allow all origins during development; tighten in prod)
# ---------------------------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Replace with your frontend origin in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Exception handlers
# ---------------------------------------------------------------------------

app.add_exception_handler(GitHubAnalyzerError, analyzer_exception_handler)  # type: ignore[arg-type]


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

app.include_router(router)


# ---------------------------------------------------------------------------
# Root / health
# ---------------------------------------------------------------------------

@app.get("/", tags=["health"], summary="Health check")
async def root() -> dict:
    return {
        "status": "ok",
        "service": "CodeNavi GitHub Analyzer API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health", tags=["health"], summary="Health check (alias)")
async def health() -> dict:
    return {"status": "ok"}
