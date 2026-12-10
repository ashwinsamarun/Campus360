"""Application configuration loaded from environment variables."""

import os
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load local .env file if present; never override explicitly set process env vars.
load_dotenv(os.path.join(BASE_DIR, ".env"))


def _parse_bool(value, default=False):
    """Parse common truthy/falsy string values safely."""
    if value is None or str(value).strip() == "":
        return default
    return str(value).strip().lower() in {"1", "true", "yes", "on"}


def _parse_origins(raw_origins):
    """Parse comma-separated CORS origins, defaulting to wildcard for local dev."""
    if not raw_origins or raw_origins.strip() == "*":
        return "*"
    origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
    return origins or "*"


class Config:
    """Base configuration for the Lumos Flask backend."""

    APP_NAME = "Lumos"
    API_PREFIX = os.getenv("API_PREFIX", "/api/v1").strip() or "/api/v1"

    FLASK_ENV = (os.getenv("FLASK_ENV") or "development").strip().lower()
    IS_DEVELOPMENT = FLASK_ENV == "development"
    # Debug mode is restricted to local development only.
    DEBUG = IS_DEVELOPMENT and _parse_bool(os.getenv("FLASK_DEBUG"), default=True)

    HOST = (os.getenv("HOST") or "0.0.0.0").strip()
    PORT = int(os.getenv("PORT", "5000"))

    CORS_ORIGINS = _parse_origins(os.getenv("CORS_ORIGINS", "*"))

    # MongoDB settings (read from environment; never hardcoded)
    MONGO_URI = (os.getenv("MONGO_URI") or "").strip()
    MONGO_DB_NAME = (os.getenv("MONGO_DB_NAME") or "lumos_db").strip() or "lumos_db"
    MONGO_SERVER_SELECTION_TIMEOUT_MS = int(
        os.getenv("MONGO_SERVER_SELECTION_TIMEOUT_MS", "2000")
    )
