import os

from flask import Flask
from flask_cors import CORS

from app.controllers.test_controller import test_bp


def create_app(config_name: str) -> Flask:
    app = Flask(__name__)
    app.config.from_object(f"config.{config_name}")

    # CORS: Use environment variable
    frontend_origin = os.getenv("FRONTEND_ORIGIN", "*")
    CORS(app, resources={r"/api/*": {"origins": frontend_origin}})

    # Register blueprints
    app.register_blueprint(test_bp, url_prefix="/api")

    return app
