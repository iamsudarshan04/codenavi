from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # GitHub Configuration
    github_token: Optional[str] = None
    
    # OpenAI Configuration
    openai_api_key: Optional[str] = None
    openai_model: str = "gpt-3.5-turbo"
    
    # Anthropic Configuration
    anthropic_api_key: Optional[str] = None
    anthropic_model: str = "claude-3-haiku-20240307"
    
    # Database Configuration
    database_url: str = "sqlite:///./github_analyzer.db"
    
    # API Configuration
    api_host: str = "0.0.0.0"
    api_port: int = 8000
    debug: bool = False
    
    # Rate Limiting
    github_rate_limit: int = 60  # requests per hour
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
