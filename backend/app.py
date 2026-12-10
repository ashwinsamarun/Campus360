"""Lumos Backend — Flask REST API entry point."""

from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from database.db import init_db
from routes import register_routes


def create_app(config_class=Config):
    """Create and configure the Flask application instance."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Allow cross-origin requests from local Expo / React Native clients
    CORS(
        app,
        resources={
            f"{app.config['API_PREFIX']}/*": {
                "origins": app.config["CORS_ORIGINS"]
            }
        },
    )

    # Initialize MongoDB settings safely (non-fatal if DB is unconfigured or offline)
    init_db(app)

    # Register API blueprints under /api/v1
    register_routes(app)

    @app.get("/")
    def root_info():
        return jsonify(
            {
                "application": app.config["APP_NAME"],
                "status": "running",
                "health_endpoint": f"{app.config['API_PREFIX']}/health",
            }
        ), 200

    @app.errorhandler(404)
    def handle_not_found(_error):
        return jsonify({"success": False, "error": "Endpoint not found."}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(_error):
        return jsonify({"success": False, "error": "Method not allowed."}), 405

    @app.errorhandler(500)
    def handle_internal_error(_error):
        return jsonify({"success": False, "error": "Internal server error."}), 500

    return app


app = create_app()


if __name__ == "__main__":
    app.run(
        host=app.config["HOST"],
        port=app.config["PORT"],
        debug=app.config["DEBUG"],
    )
