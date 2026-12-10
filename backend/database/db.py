"""MongoDB connection manager using PyMongo with safe health checks."""

import re
from pymongo import MongoClient
from pymongo.errors import ConfigurationError, PyMongoError

_client = None
_mongo_uri = ""
_db_name = "lumos_db"
_timeout_ms = 2000


def _sanitize_error_message(error_text):
    """Strip any embedded credentials from MongoDB error strings."""
    return re.sub(r"://[^/@]+@", "://***:***@", str(error_text))


def init_db(app):
    """Store MongoDB settings from Flask config without crashing if DB is offline."""
    global _client, _mongo_uri, _db_name, _timeout_ms

    _mongo_uri = (app.config.get("MONGO_URI") or "").strip()
    _db_name = (app.config.get("MONGO_DB_NAME") or "lumos_db").strip() or "lumos_db"
    _timeout_ms = int(app.config.get("MONGO_SERVER_SELECTION_TIMEOUT_MS", 2000))

    if _client is not None:
        _client.close()
        _client = None

    if not _mongo_uri:
        return None

    try:
        _client = MongoClient(
            _mongo_uri,
            serverSelectionTimeoutMS=_timeout_ms,
            connectTimeoutMS=_timeout_ms,
        )
    except (ConfigurationError, ValueError):
        # Keep _client as None so health checks report an accurate failure state
        _client = None

    return _client


def get_db():
    """Return the configured MongoDB database handle, or None when unconfigured."""
    if _client is None:
        return None
    return _client[_db_name]


def check_db_connection():
    """Check MongoDB connectivity safely and distinguish configuration vs connection states."""
    if not _mongo_uri:
        return {
            "status": "not_configured",
            "database": _db_name,
            "message": "MONGO_URI is not configured in environment variables.",
        }

    client = _client
    if client is None:
        try:
            client = MongoClient(
                _mongo_uri,
                serverSelectionTimeoutMS=_timeout_ms,
                connectTimeoutMS=_timeout_ms,
            )
        except Exception as exc:
            return {
                "status": "disconnected",
                "database": _db_name,
                "message": "Invalid or unreachable MongoDB configuration.",
                "error": _sanitize_error_message(exc),
            }

    try:
        client.admin.command("ping")
        return {
            "status": "connected",
            "database": _db_name,
            "message": "MongoDB connection verified.",
        }
    except PyMongoError as exc:
        return {
            "status": "disconnected",
            "database": _db_name,
            "message": "MongoDB server is unreachable.",
            "error": _sanitize_error_message(exc),
        }
    except Exception as exc:
        return {
            "status": "disconnected",
            "database": _db_name,
            "message": "Database health check failed.",
            "error": _sanitize_error_message(exc),
        }
