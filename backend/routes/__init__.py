"""Route registration for the Lumos Flask backend."""

from routes.health_routes import health_bp


def register_routes(app):
    """Register API blueprints under the configured version prefix."""
    api_prefix = app.config.get("API_PREFIX", "/api/v1")
    app.register_blueprint(health_bp, url_prefix=api_prefix)
