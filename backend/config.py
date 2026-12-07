from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "bulldozed"
    JWT_SECRET: str = "6e7accdadfed04afa169039db20e753a38626951f525474c355dcc064e676feb"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 10080
    
    SMTP_HOST: str = "localhost"
    SMTP_PORT: int = 1025
    SMTP_USER: str = "test"
    SMTP_PASSWORD: str = "test"
    FROM_EMAIL: str = "no-reply@bulldozed.com"

    CORS_ORIGINS: str = ["http://localhost:5173", "http://localhost:3000"]
    OTP_EXPIRE_MINUTES: int = 5
    OTP_MAX_ATTEMPTS: int = 5

    class Config:
        env_file = ".env"
        extra = "ignore" 

@lru_cache
def get_settings():
    return Settings()

settings = get_settings()