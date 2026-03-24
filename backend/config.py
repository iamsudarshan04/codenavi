from functools import lru_cache
from pydantic import BaseSettings, Field
from typing import List, Optional


class Settings(BaseSettings):
    # GitHub
    github_token: Optional[str] = Field(None, env="GITHUB_TOKEN")

    # Database (aiosqlite URI)
    database_dsn: str = Field("file:./data.db?mode=rwc", env="DATABASE_DSN")

    # CORS
    allowed_origins: List[str] = Field(["*"], env="ALLOWED_ORIGINS")

    # AI keys (optional)
    openai_api_key: Optional[str] = Field(None, env="OPENAI_API_KEY")
    anthropic_api_key: Optional[str] = Field(None, env="ANTHROPIC_API_KEY")

    # App
    debug: bool = Field(False, env="DEBUG")

    class Config:
        env_file = ".env"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
