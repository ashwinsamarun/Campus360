"""Health check route blueprint for the Lumos backend."""

from flask import Blueprint, current_app, jsonify
from database.db import check_db_connection

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health_check():
    """Report Flask API status and current MongoDB connectivity state."""
    db_status = check_db_connection()

    return jsonify(
        {
            "status": "ok",
            "application": current_app.config.get("APP_NAME", "Lumos"),
            "api_prefix": current_app.config.get("API_PREFIX", "/api/v1"),
            "database": db_status,
        }
    ), 200
