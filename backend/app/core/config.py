from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Aegis Assistant"
    environment: str = "development"
    database_url: str = "sqlite+aiosqlite:///./aegis.db"
    jwt_secret: str = "replace-this-in-production-with-a-long-random-secret"
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 60
    cors_origins: str = "http://localhost:3000"
    openai_api_key: str | None = None
    ollama_url: str = "http://localhost:11434"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
@lru_cache
def get_settings() -> Settings: return Settings()
