import time
import logging
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

from .config import settings

from .routers import analyze, compare, chat
from .services.github import ping as github_ping
from .db import check_db_connection

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("backend")


app = FastAPI(title="Repo Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def timing_middleware(request: Request, call_next):
    start = time.perf_counter()
    response: Response = await call_next(request)
    elapsed = time.perf_counter() - start
    # add header and log
    response.headers["X-Process-Time"] = f"{elapsed:.3f}s"
    logger.info(f"{request.method} {request.url.path} completed in {elapsed:.3f}s")
    return response


app.include_router(analyze.router, prefix="/api", tags=["analyze"])
app.include_router(compare.router, prefix="/api", tags=["compare"])
app.include_router(chat.router, prefix="/api", tags=["chat"])


@app.get("/health")
async def health():
    """Health check: GitHub API + DB connectivity"""
    gh_ok = await github_ping()
    db_ok = await check_db_connection()
    status = {
        "github": "ok" if gh_ok else "error",
        "database": "ok" if db_ok else "error",
    }
    overall = all([gh_ok, db_ok])
    return {"status": "ok" if overall else "degraded", "checks": status}
